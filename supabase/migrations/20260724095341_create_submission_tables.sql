/*
# Create user submission tables for DA8A Labs website

## Purpose
Stores data submitted by website visitors — contact messages, newsletter subscriptions,
course enrollments, event registrations, and job applications. This is a single-tenant
marketing site with no sign-in screen, so the anon-key client needs INSERT access for form
submissions. Reads are restricted to authenticated (admin) users only — visitors should not
be able to read other people's submissions.

## New Tables

### 1. `contact_messages`
Messages submitted via the contact form.
- `id`, `name`, `email`, `phone` (optional), `interest` (course/training/solutions/etc.)
- `message` (text)
- `status` (text) — new / read / responded (default 'new')
- `created_at`

### 2. `newsletter_subscriptions`
Email subscriptions to the newsletter.
- `id`, `email` (unique), `source` (text — where they signed up)
- `subscribed` (boolean, default true)
- `created_at`

### 3. `enrollments`
Course enrollment requests.
- `id`, `name`, `email`, `phone`, `course_slug` (references courses.slug)
- `message` (text, optional)
- `status` (text) — new / contacted / enrolled (default 'new')
- `created_at`

### 4. `event_registrations`
Registrations for events.
- `id`, `name`, `email`, `phone`, `event_id` (references events.id)
- `created_at`

### 5. `job_applications`
Applications for open positions.
- `id`, `name`, `email`, `phone`, `position` (text)
- `message` (text, optional)
- `resume_url` (text, optional)
- `status` (text) — new / reviewed / shortlisted / rejected (default 'new')
- `created_at`

## Security
- RLS enabled on all tables.
- INSERT only for anon + authenticated (visitors can submit forms).
- SELECT/UPDATE/DELETE restricted to authenticated (admin-only).
- No public read — submissions contain private user data.
*/

-- ========== contact_messages ==========
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  interest text,
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_contact_messages" ON contact_messages;
CREATE POLICY "auth_read_contact_messages" ON contact_messages FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_contact_messages" ON contact_messages;
CREATE POLICY "auth_update_contact_messages" ON contact_messages FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_contact_messages" ON contact_messages;
CREATE POLICY "auth_delete_contact_messages" ON contact_messages FOR DELETE
  TO authenticated USING (true);

-- ========== newsletter_subscriptions ==========
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  source text,
  subscribed boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_newsletter" ON newsletter_subscriptions;
CREATE POLICY "anon_insert_newsletter" ON newsletter_subscriptions FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_newsletter" ON newsletter_subscriptions;
CREATE POLICY "auth_read_newsletter" ON newsletter_subscriptions FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_newsletter" ON newsletter_subscriptions;
CREATE POLICY "auth_update_newsletter" ON newsletter_subscriptions FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_newsletter" ON newsletter_subscriptions;
CREATE POLICY "auth_delete_newsletter" ON newsletter_subscriptions FOR DELETE
  TO authenticated USING (true);

-- ========== enrollments ==========
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  course_slug text REFERENCES courses(slug) ON DELETE SET NULL,
  message text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_enrollments" ON enrollments;
CREATE POLICY "anon_insert_enrollments" ON enrollments FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_enrollments" ON enrollments;
CREATE POLICY "auth_read_enrollments" ON enrollments FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_enrollments" ON enrollments;
CREATE POLICY "auth_update_enrollments" ON enrollments FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_enrollments" ON enrollments;
CREATE POLICY "auth_delete_enrollments" ON enrollments FOR DELETE
  TO authenticated USING (true);

-- ========== event_registrations ==========
CREATE TABLE IF NOT EXISTS event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  event_id uuid REFERENCES events(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_event_registrations" ON event_registrations;
CREATE POLICY "anon_insert_event_registrations" ON event_registrations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_event_registrations" ON event_registrations;
CREATE POLICY "auth_read_event_registrations" ON event_registrations FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_event_registrations" ON event_registrations;
CREATE POLICY "auth_update_event_registrations" ON event_registrations FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_event_registrations" ON event_registrations;
CREATE POLICY "auth_delete_event_registrations" ON event_registrations FOR DELETE
  TO authenticated USING (true);

-- ========== job_applications ==========
CREATE TABLE IF NOT EXISTS job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  position text NOT NULL,
  message text,
  resume_url text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_job_applications" ON job_applications;
CREATE POLICY "anon_insert_job_applications" ON job_applications FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_job_applications" ON job_applications;
CREATE POLICY "auth_read_job_applications" ON job_applications FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_job_applications" ON job_applications;
CREATE POLICY "auth_update_job_applications" ON job_applications FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_job_applications" ON job_applications;
CREATE POLICY "auth_delete_job_applications" ON job_applications FOR DELETE
  TO authenticated USING (true);

-- ========== Indexes ==========
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_enrollments_status ON enrollments(status);
CREATE INDEX IF NOT EXISTS idx_enrollments_course_slug ON enrollments(course_slug);
CREATE INDEX IF NOT EXISTS idx_event_registrations_event_id ON event_registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_status ON job_applications(status);
CREATE INDEX IF NOT EXISTS idx_job_applications_position ON job_applications(position);
