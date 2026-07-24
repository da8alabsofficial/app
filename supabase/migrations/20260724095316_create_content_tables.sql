/*
# Create content tables for DA8A Labs website

## Purpose
Stores the website's public content — courses, blog posts, events, projects, and testimonials —
so they can be managed dynamically instead of hard-coded. This is a single-tenant marketing site
with no sign-in screen, so all content is public-read and managed via the service role key.

## New Tables

### 1. `courses`
Stores all academy courses and bootcamps.
- `id` (uuid, primary key)
- `slug` (text, unique) — URL-friendly identifier
- `title` (text, not null)
- `tagline` (text) — short subtitle
- `level` (text) — Beginner / Intermediate / Advanced / All Levels
- `duration` (text) — e.g. "8 Weeks"
- `format` (text) — e.g. "Live + Hands-on Labs"
- `overview` (text) — full description
- `outcomes` (jsonb) — array of learning outcome strings
- `projects` (jsonb) — array of project names
- `curriculum` (jsonb) — array of { module, topics[] }
- `career_path` (jsonb) — array of career role strings
- `faqs` (jsonb) — array of { q, a }
- `icon` (text) — lucide icon name
- `color` (text) — tailwind gradient classes
- `featured` (boolean, default false)
- `sort_order` (int, default 0)
- `created_at` / `updated_at` (timestamps)

### 2. `blog_posts`
Stores blog articles.
- `id`, `slug` (unique), `title`, `excerpt`, `content`, `category`, `author`
- `image_url` (text) — optional cover image
- `read_time` (text) — e.g. "8 min"
- `published` (boolean, default false)
- `published_at` (timestamptz)
- `created_at` / `updated_at`

### 3. `events`
Stores upcoming and past events.
- `id`, `title`, `description`, `date` (date), `time` (text), `type` (text)
- `location` (text) — "Online" or physical venue
- `registration_url` (text)
- `created_at` / `updated_at`

### 4. `projects`
Stores portfolio projects.
- `id`, `title`, `description`, `category`, `tags` (jsonb array)
- `icon` (text), `image_url` (text)
- `sort_order` (int, default 0)
- `created_at` / `updated_at`

### 5. `testimonials`
Stores student/alumni testimonials.
- `id`, `name`, `role`, `text`, `rating` (int, 1-5)
- `avatar_url` (text, optional)
- `sort_order` (int, default 0)
- `created_at` / `updated_at`

## Security
- RLS enabled on all tables.
- Public SELECT for anon + authenticated (content is intentionally public).
- No INSERT/UPDATE/DELETE via anon key — content is managed server-side only.
*/

-- ========== courses ==========
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  tagline text,
  level text NOT NULL DEFAULT 'All Levels',
  duration text,
  format text,
  overview text,
  outcomes jsonb DEFAULT '[]'::jsonb,
  projects jsonb DEFAULT '[]'::jsonb,
  curriculum jsonb DEFAULT '[]'::jsonb,
  career_path jsonb DEFAULT '[]'::jsonb,
  faqs jsonb DEFAULT '[]'::jsonb,
  icon text DEFAULT 'BrainCircuit',
  color text DEFAULT 'from-primary to-accent',
  featured boolean DEFAULT false,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_courses" ON courses;
CREATE POLICY "public_read_courses" ON courses FOR SELECT
  TO anon, authenticated USING (true);

-- ========== blog_posts ==========
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  excerpt text,
  content text,
  category text,
  author text DEFAULT 'DA8A Labs',
  image_url text,
  read_time text,
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_blog_posts" ON blog_posts;
CREATE POLICY "public_read_blog_posts" ON blog_posts FOR SELECT
  TO anon, authenticated USING (true);

-- ========== events ==========
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  date date NOT NULL,
  time text,
  type text,
  location text DEFAULT 'Online',
  registration_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_events" ON events;
CREATE POLICY "public_read_events" ON events FOR SELECT
  TO anon, authenticated USING (true);

-- ========== projects ==========
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  tags jsonb DEFAULT '[]'::jsonb,
  icon text DEFAULT 'LayoutDashboard',
  image_url text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

-- ========== testimonials ==========
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text,
  text text NOT NULL,
  rating int DEFAULT 5,
  avatar_url text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_testimonials" ON testimonials;
CREATE POLICY "public_read_testimonials" ON testimonials FOR SELECT
  TO anon, authenticated USING (true);

-- ========== Indexes ==========
CREATE INDEX IF NOT EXISTS idx_courses_slug ON courses(slug);
CREATE INDEX IF NOT EXISTS idx_courses_featured ON courses(featured);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);

-- ========== updated_at trigger ==========
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_courses_updated ON courses;
CREATE TRIGGER trg_courses_updated BEFORE UPDATE ON courses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS trg_blog_posts_updated ON blog_posts;
CREATE TRIGGER trg_blog_posts_updated BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS trg_events_updated ON events;
CREATE TRIGGER trg_events_updated BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS trg_projects_updated ON projects;
CREATE TRIGGER trg_projects_updated BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS trg_testimonials_updated ON testimonials;
CREATE TRIGGER trg_testimonials_updated BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
