-- ============================================================
-- CodeVolt — Supabase schema
-- Run this in: Supabase Dashboard > SQL Editor > New query
-- ============================================================

-- 1. Site-wide settings (availability, etc.)
CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_settings (key, value) VALUES
  ('availability_open', 'true'),
  ('availability_text', '2 slots for July'),
  ('availability_sub',  'Booking projects starting next month')
ON CONFLICT (key) DO NOTHING;

-- 2. Projects (Work page case studies)
CREATE TABLE IF NOT EXISTS projects (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT        NOT NULL,
  category    TEXT        NOT NULL DEFAULT '',
  year        TEXT        NOT NULL DEFAULT '',
  description TEXT        NOT NULL DEFAULT '',
  featured    BOOLEAN     DEFAULT FALSE,
  image_url   TEXT        DEFAULT NULL,
  metrics     JSONB       DEFAULT '[]',
  tech_stack  TEXT[]      DEFAULT '{}',
  sort_order  INT         DEFAULT 0,
  visible     BOOLEAN     DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Services (the 8 detail cards)
CREATE TABLE IF NOT EXISTS services (
  id          UUID    DEFAULT gen_random_uuid() PRIMARY KEY,
  number      TEXT    NOT NULL DEFAULT '',
  audience    TEXT    NOT NULL DEFAULT 'Business' CHECK (audience IN ('Business','Startup','Both')),
  title       TEXT    NOT NULL,
  description TEXT    NOT NULL DEFAULT '',
  features    TEXT[]  DEFAULT '{}',
  price       TEXT    NOT NULL DEFAULT '',
  price_label TEXT    NOT NULL DEFAULT 'Starting from',
  tags        TEXT[]  DEFAULT '{}',
  sort_order  INT     DEFAULT 0,
  visible     BOOLEAN DEFAULT TRUE
);

-- 4. Pricing packages (the 4 cards)
CREATE TABLE IF NOT EXISTS pricing (
  id          UUID    DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT    NOT NULL,
  price       TEXT    NOT NULL,
  price_label TEXT    NOT NULL DEFAULT 'One-time, from',
  description TEXT    NOT NULL DEFAULT '',
  features    TEXT[]  DEFAULT '{}',
  featured    BOOLEAN DEFAULT FALSE,
  cta_label   TEXT    NOT NULL DEFAULT 'Get started',
  sort_order  INT     DEFAULT 0,
  visible     BOOLEAN DEFAULT TRUE
);

-- 5. Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id         UUID    DEFAULT gen_random_uuid() PRIMARY KEY,
  quote      TEXT    NOT NULL,
  name       TEXT    NOT NULL DEFAULT '',
  role       TEXT    NOT NULL DEFAULT '',
  sort_order INT     DEFAULT 0,
  visible    BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- Seed: Services
-- ============================================================
INSERT INTO services (number, audience, title, description, features, price, price_label, tags, sort_order) VALUES
('01', 'Business', 'Business Websites',     'Fast, modern sites that build trust and turn visitors into customers — not just a digital business card.',              ARRAY['Custom design','Mobile-ready','Contact / enquiry','SEO basics'],   '18k', 'Starting from', ARRAY['Landing','Booking'],         10),
('02', 'Business', 'Ordering Systems',      'QR-to-table or online ordering with a kitchen/admin view and payments — built for restaurants, cafes and shops.',         ARRAY['Live menu','Order flow','Payments','Admin panel'],                  '45k', 'Starting from', ARRAY['Restaurant','Retail'],       20),
('03', 'Business', 'Inventory Management',  'Know your stock, suppliers and sales at a glance — with low-stock alerts and clean reports.',                             ARRAY['Stock tracking','Supplier log','Alerts','Reports'],                '50k', 'Starting from', ARRAY['Dashboard','Reports'],       30),
('04', 'Startup',  'AI Chatbots',           'Support and sales assistants trained on your own docs, products and FAQs — available 24/7 on your site or WhatsApp.',    ARRAY['Trained on you','Web / WhatsApp','Lead capture','Handoff'],        '40k', 'Starting from', ARRAY['Support','Sales'],           40),
('05', 'Startup',  'AI Automations',        'Auto-reply and classify emails, process documents, and wire up workflows so your team stops doing repetitive work.',     ARRAY['Email triage','Doc processing','Workflows','Integrations'],        '40k', 'Starting from', ARRAY['Email','Workflows'],         50),
('06', 'Startup',  'Data & Pipelines',      'Move and transform data reliably between your tools and databases — scheduled, monitored and built to scale.',           ARRAY['ETL / sync','Scheduling','Validation','Scale-ready'],             '55k', 'Starting from', ARRAY['ETL','Sync'],                60),
('07', 'Startup',  'Logging & Monitoring',  'Stop flying blind. Centralised logs, dashboards and alerts so you know the moment something breaks.',                    ARRAY['Log pipeline','Dashboards','Alerting','Uptime'],                  '35k', 'Starting from', ARRAY['Observability','Alerts'],    70),
('08', 'Both',     'Consulting & Advisory', 'Not sure what to build? Get a senior developer on call for architecture, AI strategy, code reviews and roadmapping.',    ARRAY['Strategy calls','Architecture','Code reviews','Roadmaps'],        '2k',  'Per hour',       ARRAY['Strategy','Reviews'],        80)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Seed: Pricing
-- ============================================================
INSERT INTO pricing (name, price, price_label, description, features, featured, cta_label, sort_order) VALUES
('Starter Site',     '18k', 'One-time, from', 'A clean 1–3 page site to get your business online and credible.',               ARRAY['Custom design','Mobile-ready','Contact form','Launch + handoff'],                         FALSE, 'Get started', 10),
('Business System',  '45k', 'One-time, from', 'Ordering, inventory or booking systems with an admin dashboard.',                ARRAY['Custom workflows','Admin dashboard','Payments setup','Team training'],                      TRUE,  'Get started', 20),
('AI Automation',    '40k', 'One-time, from', 'Chatbots, email automation, data pipelines and monitoring.',                    ARRAY['Custom AI workflow','Integrations','Monitoring','Handoff docs'],                          FALSE, 'Get started', 30),
('Consulting',       '2k',  'Per hour',        'Advisory, architecture and reviews — by the hour or on retainer.',              ARRAY['Strategy calls','Code reviews','Roadmapping','On-call support'],                          FALSE, 'Book a call',  40)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Row Level Security
-- ============================================================
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects      ENABLE ROW LEVEL SECURITY;
ALTER TABLE services      ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing       ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read projects"      ON projects       FOR SELECT USING (visible = true);
CREATE POLICY "Public read services"      ON services       FOR SELECT USING (visible = true);
CREATE POLICY "Public read pricing"       ON pricing        FOR SELECT USING (visible = true);
CREATE POLICY "Public read testimonials"  ON testimonials   FOR SELECT USING (visible = true);

CREATE POLICY "Auth write site_settings"  ON site_settings  FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write projects"       ON projects        FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write services"       ON services        FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write pricing"        ON pricing         FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write testimonials"   ON testimonials    FOR ALL USING (auth.role() = 'authenticated');

-- ============================================================
-- Storage (run after creating the bucket in the dashboard)
-- Supabase Dashboard > Storage > New bucket > name: "project-images" > Public: ON
-- Then run:
-- ============================================================
-- CREATE POLICY "Auth upload images"  ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'project-images' AND auth.role() = 'authenticated');
-- CREATE POLICY "Auth delete images"  ON storage.objects FOR DELETE USING (bucket_id = 'project-images' AND auth.role() = 'authenticated');
-- CREATE POLICY "Public read images"  ON storage.objects FOR SELECT USING (bucket_id = 'project-images');

-- ============================================================
-- Admin user: Supabase Dashboard > Authentication > Users > Add user
-- Set the email and password you want to use for the admin portal.
-- ============================================================
