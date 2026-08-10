-- Neon Data API access control for kenyan-schools-org
-- Roles: authenticated (valid JWT) · anonymous (guest JWT)
-- App path (Prisma as table owner) bypasses RLS unless FORCE is set.
-- Docs: https://neon.com/docs/data-api/access-control

-- ---------------------------------------------------------------------------
-- Layer 1: table privileges
-- ---------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO authenticated, anonymous;

-- Public directory reads
GRANT SELECT ON TABLE "School" TO authenticated, anonymous;

-- Community writes (no row reads via Data API — PII / moderation)
GRANT INSERT ON TABLE "Suggestion" TO authenticated, anonymous;
GRANT INSERT ON TABLE "ContributorApplication" TO authenticated, anonymous;

-- Authenticated may attach evidence metadata (files still go to R2 via Next)
GRANT INSERT ON TABLE "SuggestionAttachment" TO authenticated;

-- Transparent audit log of applied field changes
GRANT SELECT ON TABLE "ApprovedChange" TO authenticated, anonymous;

-- Future tables inherit least privilege
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT ON TABLES TO anonymous;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated, anonymous;

-- ---------------------------------------------------------------------------
-- Layer 2: enable RLS (deny-by-default until policies exist)
-- ---------------------------------------------------------------------------
ALTER TABLE "School" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Suggestion" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "SuggestionAttachment" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ContributorApplication" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ApprovedChange" ENABLE ROW LEVEL SECURITY;

-- Drop prior policies if re-running
DROP POLICY IF EXISTS school_select_public ON "School";
DROP POLICY IF EXISTS school_select_auth ON "School";
DROP POLICY IF EXISTS suggestion_insert_anon ON "Suggestion";
DROP POLICY IF EXISTS suggestion_insert_auth ON "Suggestion";
DROP POLICY IF EXISTS suggestion_select_own_auth ON "Suggestion";
DROP POLICY IF EXISTS attachment_insert_auth ON "SuggestionAttachment";
DROP POLICY IF EXISTS application_insert_anon ON "ContributorApplication";
DROP POLICY IF EXISTS application_insert_auth ON "ContributorApplication";
DROP POLICY IF EXISTS approved_select_public ON "ApprovedChange";
DROP POLICY IF EXISTS approved_select_auth ON "ApprovedChange";

-- School: anyone (with API role) can read all directory rows
CREATE POLICY school_select_public ON "School"
  FOR SELECT TO anonymous
  USING (true);

CREATE POLICY school_select_auth ON "School"
  FOR SELECT TO authenticated
  USING (true);

-- Suggestion: insert only (moderation queue is private)
CREATE POLICY suggestion_insert_anon ON "Suggestion"
  FOR INSERT TO anonymous
  WITH CHECK (true);

CREATE POLICY suggestion_insert_auth ON "Suggestion"
  FOR INSERT TO authenticated
  WITH CHECK (true);

-- Optional: signed-in users can read suggestions they tagged with their auth user id
-- when contributorEmail stores auth.user_id() or email; currently open-form has no user_id.
-- Keep SELECT closed for Data API roles (no policy = no SELECT).

CREATE POLICY attachment_insert_auth ON "SuggestionAttachment"
  FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY application_insert_anon ON "ContributorApplication"
  FOR INSERT TO anonymous
  WITH CHECK (true);

CREATE POLICY application_insert_auth ON "ContributorApplication"
  FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY approved_select_public ON "ApprovedChange"
  FOR SELECT TO anonymous
  USING (true);

CREATE POLICY approved_select_auth ON "ApprovedChange"
  FOR SELECT TO authenticated
  USING (true);

-- Explicit: no UPDATE/DELETE policies for Data API roles on any public table.
-- Writes that change schools go through Next.js + Prisma (owner / service path).
