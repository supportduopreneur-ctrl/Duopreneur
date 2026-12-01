-- PostgreSQL / Supabase Migration Schema for Agency Enquiries
-- Run this SQL against your PostgreSQL or Supabase database before production deployment.

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_required TEXT NOT NULL,
  estimated_budget TEXT NOT NULL,
  project_timeline TEXT NOT NULL,
  project_description TEXT NOT NULL,
  source_ip TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_enquiries (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  services JSONB NOT NULL,
  project_title TEXT NOT NULL,
  project_summary TEXT NOT NULL,
  existing_state TEXT NOT NULL,
  reference_links TEXT,
  estimated_budget TEXT NOT NULL,
  project_timeline TEXT NOT NULL,
  preferred_channel TEXT NOT NULL,
  source_ip TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_enquiries_created_at ON contact_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_project_enquiries_created_at ON project_enquiries (created_at DESC);
