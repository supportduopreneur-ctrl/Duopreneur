-- PostgreSQL / Supabase Migration Schema for Agency Enquiries, Call Bookings & Reviews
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

CREATE TABLE IF NOT EXISTS call_bookings (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  call_topic TEXT NOT NULL,
  call_format TEXT NOT NULL,
  preferred_date TEXT NOT NULL,
  preferred_time_slot TEXT NOT NULL,
  timezone TEXT NOT NULL,
  agenda_notes TEXT,
  source_ip TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS client_reviews (
  id UUID PRIMARY KEY,
  client_name TEXT NOT NULL,
  role_or_title TEXT,
  company TEXT NOT NULL,
  project_name TEXT NOT NULL,
  project_type TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  feedback TEXT NOT NULL,
  consent_to_publish BOOLEAN NOT NULL DEFAULT FALSE,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  source_ip TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_enquiries_created_at ON contact_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_project_enquiries_created_at ON project_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_call_bookings_created_at ON call_bookings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_client_reviews_created_at ON client_reviews (created_at DESC);
