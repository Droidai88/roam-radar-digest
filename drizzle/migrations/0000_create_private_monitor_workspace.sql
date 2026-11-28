CREATE TABLE public.monitor_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  name text NOT NULL,
  url text NOT NULL,
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'fr', 'es', 'it', 'pt', 'de')),
  region text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'travel',
  cadence_days smallint NOT NULL DEFAULT 7 CHECK (cadence_days IN (1, 3, 7, 14)),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused')),
  last_scan_at timestamptz,
  next_scan_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, id),
  UNIQUE (owner_id, url)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.monitor_sources TO authenticated;
GRANT ALL ON public.monitor_sources TO service_role;
ALTER TABLE public.monitor_sources ENABLE ROW LEVEL SECURITY;
CREATE POLICY monitor_sources_select_own ON public.monitor_sources FOR SELECT TO authenticated USING ((select auth.uid()) = owner_id);
CREATE POLICY monitor_sources_insert_own ON public.monitor_sources FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY monitor_sources_update_own ON public.monitor_sources FOR UPDATE TO authenticated USING ((select auth.uid()) = owner_id) WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY monitor_sources_delete_own ON public.monitor_sources FOR DELETE TO authenticated USING ((select auth.uid()) = owner_id);
CREATE INDEX monitor_sources_owner_due_idx ON public.monitor_sources (owner_id, status, next_scan_at);

CREATE TABLE public.monitored_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  source_id uuid NOT NULL,
  url text NOT NULL,
  title text NOT NULL DEFAULT '',
  published_at timestamptz,
  theme text NOT NULL DEFAULT 'Destinations',
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'fr', 'es', 'it', 'pt', 'de')),
  content_hash text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  first_seen_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, id),
  UNIQUE (owner_id, source_id, url),
  FOREIGN KEY (owner_id, source_id) REFERENCES public.monitor_sources (owner_id, id) ON DELETE CASCADE
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.monitored_pages TO authenticated;
GRANT ALL ON public.monitored_pages TO service_role;
ALTER TABLE public.monitored_pages ENABLE ROW LEVEL SECURITY;
CREATE POLICY monitored_pages_select_own ON public.monitored_pages FOR SELECT TO authenticated USING ((select auth.uid()) = owner_id);
CREATE POLICY monitored_pages_insert_own ON public.monitored_pages FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY monitored_pages_update_own ON public.monitored_pages FOR UPDATE TO authenticated USING ((select auth.uid()) = owner_id) WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY monitored_pages_delete_own ON public.monitored_pages FOR DELETE TO authenticated USING ((select auth.uid()) = owner_id);
CREATE INDEX monitored_pages_owner_source_seen_idx ON public.monitored_pages (owner_id, source_id, last_seen_at DESC);

CREATE TABLE public.scan_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  source_id uuid NOT NULL,
  page_url text NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('new_page', 'updated_page')),
  title text NOT NULL DEFAULT '',
  published_at timestamptz,
  theme text NOT NULL DEFAULT 'Destinations',
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'fr', 'es', 'it', 'pt', 'de')),
  change_summary text NOT NULL DEFAULT '',
  occurred_at timestamptz NOT NULL DEFAULT now(),
  is_read boolean NOT NULL DEFAULT false,
  FOREIGN KEY (owner_id, source_id) REFERENCES public.monitor_sources (owner_id, id) ON DELETE CASCADE
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scan_events TO authenticated;
GRANT ALL ON public.scan_events TO service_role;
ALTER TABLE public.scan_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY scan_events_select_own ON public.scan_events FOR SELECT TO authenticated USING ((select auth.uid()) = owner_id);
CREATE POLICY scan_events_insert_own ON public.scan_events FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY scan_events_update_own ON public.scan_events FOR UPDATE TO authenticated USING ((select auth.uid()) = owner_id) WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY scan_events_delete_own ON public.scan_events FOR DELETE TO authenticated USING ((select auth.uid()) = owner_id);
CREATE INDEX scan_events_owner_occurred_idx ON public.scan_events (owner_id, occurred_at DESC);

CREATE TABLE public.scout_candidates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  name text NOT NULL,
  url text NOT NULL,
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'fr', 'es', 'it', 'pt', 'de')),
  region text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'travel',
  description text NOT NULL DEFAULT '',
  rationale text NOT NULL DEFAULT '',
  discovered_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'onboarded', 'dismissed')),
  UNIQUE (owner_id, url)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scout_candidates TO authenticated;
GRANT ALL ON public.scout_candidates TO service_role;
ALTER TABLE public.scout_candidates ENABLE ROW LEVEL SECURITY;
CREATE POLICY scout_candidates_select_own ON public.scout_candidates FOR SELECT TO authenticated USING ((select auth.uid()) = owner_id);
CREATE POLICY scout_candidates_insert_own ON public.scout_candidates FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY scout_candidates_update_own ON public.scout_candidates FOR UPDATE TO authenticated USING ((select auth.uid()) = owner_id) WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY scout_candidates_delete_own ON public.scout_candidates FOR DELETE TO authenticated USING ((select auth.uid()) = owner_id);
CREATE INDEX scout_candidates_owner_found_idx ON public.scout_candidates (owner_id, discovered_at DESC);

CREATE TABLE public.pitch_briefs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  title text NOT NULL,
  destination text NOT NULL DEFAULT '',
  theme text NOT NULL DEFAULT 'Destinations',
  angle text NOT NULL DEFAULT '',
  brief text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pitch_briefs TO authenticated;
GRANT ALL ON public.pitch_briefs TO service_role;
ALTER TABLE public.pitch_briefs ENABLE ROW LEVEL SECURITY;
CREATE POLICY pitch_briefs_select_own ON public.pitch_briefs FOR SELECT TO authenticated USING ((select auth.uid()) = owner_id);
CREATE POLICY pitch_briefs_insert_own ON public.pitch_briefs FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY pitch_briefs_update_own ON public.pitch_briefs FOR UPDATE TO authenticated USING ((select auth.uid()) = owner_id) WITH CHECK ((select auth.uid()) = owner_id);
CREATE POLICY pitch_briefs_delete_own ON public.pitch_briefs FOR DELETE TO authenticated USING ((select auth.uid()) = owner_id);
CREATE INDEX pitch_briefs_owner_created_idx ON public.pitch_briefs (owner_id, created_at DESC);