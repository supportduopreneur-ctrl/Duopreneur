import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import type { ContactEnquiryInput, ProjectWizardInput } from "@/lib/validation";

let pgPool: Pool | null = null;

function getPgPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;
  if (!pgPool) {
    pgPool = new Pool({
      connectionString,
      max: 5,
      ssl:
        connectionString.includes("localhost") ||
        connectionString.includes("127.0.0.1")
          ? undefined
          : { rejectUnauthorized: false },
    });
  }
  return pgPool;
}

export interface PersistenceResult {
  id: string;
  adapter: "postgres" | "supabase" | "local-dev-store";
}

async function saveLocalRecord(
  kind: "contact" | "project",
  record: Record<string, unknown>
): Promise<void> {
  const dir = path.join(process.cwd(), "data");
  await mkdir(dir, { recursive: true });
  const filePath = path.join(dir, `${kind}-enquiries.local.jsonl`);
  await appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
}

async function insertSupabase(
  table: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !serviceKey) return false;

  const response = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => "");
    throw new Error(`Supabase insert failed (${response.status}): ${errBody}`);
  }
  return true;
}

export async function saveContactEnquiry(
  data: ContactEnquiryInput,
  sourceIp: string
): Promise<PersistenceResult> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();

  const pool = getPgPool();
  if (pool) {
    await pool.query(
      `INSERT INTO contact_enquiries
        (id, full_name, email, phone, company, service_required, estimated_budget, project_timeline, project_description, source_ip, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        id,
        data.fullName,
        data.email,
        data.phone || null,
        data.company || null,
        data.serviceRequired,
        data.estimatedBudget,
        data.projectTimeline,
        data.projectDescription,
        sourceIp,
        createdAt,
      ]
    );
    return { id, adapter: "postgres" };
  }

  const supabaseSaved = await insertSupabase("contact_enquiries", {
    id,
    full_name: data.fullName,
    email: data.email,
    phone: data.phone || null,
    company: data.company || null,
    service_required: data.serviceRequired,
    estimated_budget: data.estimatedBudget,
    project_timeline: data.projectTimeline,
    project_description: data.projectDescription,
    source_ip: sourceIp,
    created_at: createdAt,
  });

  if (supabaseSaved) {
    return { id, adapter: "supabase" };
  }

  await saveLocalRecord("contact", {
    id,
    ...data,
    sourceIp,
    createdAt,
  });
  return { id, adapter: "local-dev-store" };
}

export async function saveProjectEnquiry(
  data: ProjectWizardInput,
  sourceIp: string
): Promise<PersistenceResult> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();

  const pool = getPgPool();
  if (pool) {
    await pool.query(
      `INSERT INTO project_enquiries
        (id, full_name, email, phone, company, services, project_title, project_summary, existing_state, reference_links, estimated_budget, project_timeline, preferred_channel, source_ip, created_at)
       VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
      [
        id,
        data.fullName,
        data.email,
        data.phone || null,
        data.company || null,
        JSON.stringify(data.services),
        data.projectTitle,
        data.projectSummary,
        data.existingState,
        data.referenceLinks || null,
        data.estimatedBudget,
        data.projectTimeline,
        data.preferredChannel,
        sourceIp,
        createdAt,
      ]
    );
    return { id, adapter: "postgres" };
  }

  const supabaseSaved = await insertSupabase("project_enquiries", {
    id,
    full_name: data.fullName,
    email: data.email,
    phone: data.phone || null,
    company: data.company || null,
    services: data.services,
    project_title: data.projectTitle,
    project_summary: data.projectSummary,
    existing_state: data.existingState,
    reference_links: data.referenceLinks || null,
    estimated_budget: data.estimatedBudget,
    project_timeline: data.projectTimeline,
    preferred_channel: data.preferredChannel,
    source_ip: sourceIp,
    created_at: createdAt,
  });

  if (supabaseSaved) {
    return { id, adapter: "supabase" };
  }

  await saveLocalRecord("project", {
    id,
    ...data,
    sourceIp,
    createdAt,
  });
  return { id, adapter: "local-dev-store" };
}
