import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import type {
  ClientReviewInput,
  ContactEnquiryInput,
  ProjectWizardInput,
  ScheduleCallInput,
} from "@/lib/validation";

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
  kind: "contact" | "project" | "call-booking" | "client-review",
  record: Record<string, unknown>
): Promise<void> {
  const dir = path.join(process.cwd(), "data");
  await mkdir(dir, { recursive: true });
  const filePath = path.join(dir, `${kind}.local.jsonl`);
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

  await saveLocalRecord("contact", { id, ...data, sourceIp, createdAt });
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

  await saveLocalRecord("project", { id, ...data, sourceIp, createdAt });
  return { id, adapter: "local-dev-store" };
}

export async function saveCallBooking(
  data: ScheduleCallInput,
  sourceIp: string
): Promise<PersistenceResult> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();

  const pool = getPgPool();
  if (pool) {
    await pool.query(
      `INSERT INTO call_bookings
        (id, full_name, email, phone, company, call_topic, call_format, preferred_date, preferred_time_slot, timezone, agenda_notes, source_ip, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [
        id,
        data.fullName,
        data.email,
        data.phone || null,
        data.company || null,
        data.callTopic,
        data.callFormat,
        data.preferredDate,
        data.preferredTimeSlot,
        data.timezone,
        data.agendaNotes || null,
        sourceIp,
        createdAt,
      ]
    );
    return { id, adapter: "postgres" };
  }

  const supabaseSaved = await insertSupabase("call_bookings", {
    id,
    full_name: data.fullName,
    email: data.email,
    phone: data.phone || null,
    company: data.company || null,
    call_topic: data.callTopic,
    call_format: data.callFormat,
    preferred_date: data.preferredDate,
    preferred_time_slot: data.preferredTimeSlot,
    timezone: data.timezone,
    agenda_notes: data.agendaNotes || null,
    source_ip: sourceIp,
    created_at: createdAt,
  });

  if (supabaseSaved) {
    return { id, adapter: "supabase" };
  }

  await saveLocalRecord("call-booking", { id, ...data, sourceIp, createdAt });
  return { id, adapter: "local-dev-store" };
}

export async function saveClientReview(
  data: ClientReviewInput,
  sourceIp: string
): Promise<PersistenceResult> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();

  const pool = getPgPool();
  if (pool) {
    await pool.query(
      `INSERT INTO client_reviews
        (id, client_name, role_or_title, company, project_name, project_type, rating, feedback, consent_to_publish, verified, source_ip, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [
        id,
        data.clientName,
        data.roleOrTitle || null,
        data.company,
        data.projectName,
        data.projectType,
        data.rating,
        data.feedback,
        data.consentToPublish,
        false,
        sourceIp,
        createdAt,
      ]
    );
    return { id, adapter: "postgres" };
  }

  const supabaseSaved = await insertSupabase("client_reviews", {
    id,
    client_name: data.clientName,
    role_or_title: data.roleOrTitle || null,
    company: data.company,
    project_name: data.projectName,
    project_type: data.projectType,
    rating: data.rating,
    feedback: data.feedback,
    consent_to_publish: data.consentToPublish,
    verified: false,
    source_ip: sourceIp,
    created_at: createdAt,
  });

  if (supabaseSaved) {
    return { id, adapter: "supabase" };
  }

  await saveLocalRecord("client-review", {
    id,
    ...data,
    verified: false,
    sourceIp,
    createdAt,
  });
  return { id, adapter: "local-dev-store" };
}
