import { useState, useEffect, useMemo, type FormEvent, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock3,
  Compass,
  Globe2,
  HeartPulse,
  Hotel,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  MapPin,
  Pause,
  Play,
  Plus,
  Radar,
  Search,
  ShoppingBag,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";

import madeiraImage from "@/assets/madeira-coast.png";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import type { Database } from "@/integrations/supabase/types";
import { generateEditorialPitch, discoverSources, scanSource } from "@/lib/monitoring.functions";
import { t, topicLabel, tx } from "@/lib/monitoring-copy";
import {
  CADENCE_DAYS,
  COVERAGE_MATRIX,
  COVERAGE_PUBLICATIONS,
  LOCALE_META,
  SAMPLE_CANDIDATES,
  SAMPLE_EVENTS,
  SAMPLE_SOURCES,
  SEASONAL_WINDOWS,
  BRAND_SIGNALS,
  SUPPORTED_LOCALES,
  TOPICS,
  isCadenceDays,
  isSupportedLocale,
  nextScheduledAt,
  type CadenceDays,
  type EditorialPitch,
  type Locale,
  type MonitorSource,
  type ScanEvent,
  type ScoutCandidate,
  type Topic,
} from "@/lib/monitoring-model";
import { useWorkspaceAuth } from "@/lib/workspace-auth-context";

type SourceRow = Database["public"]["Tables"]["monitor_sources"]["Row"];
type EventRow = Database["public"]["Tables"]["scan_events"]["Row"];
type CandidateRow = Database["public"]["Tables"]["scout_candidates"]["Row"];
type PitchRow = Database["public"]["Tables"]["pitch_briefs"]["Row"];
type WorkspaceData = {
  sources: MonitorSource[];
  events: ScanEvent[];
  candidates: ScoutCandidate[];
  pitches: EditorialPitch[];
};
type Section = "radar" | "sources" | "dispatches" | "scout" | "intelligence";
type SourceDraft = {
  name: string;
  url: string;
  region: string;
  language: Locale;
  category: Topic;
  cadenceDays: CadenceDays;
};
type PitchDraft = Pick<EditorialPitch, "title" | "destination" | "theme" | "angle" | "brief">;

const EMPTY_WORKSPACE: WorkspaceData = { sources: [], events: [], candidates: [], pitches: [] };
const QUERY_KEY = "editorial-workspace";
const LOCALE_TAG: Record<Locale, string> = {
  en: "en-GB",
  fr: "fr-FR",
  es: "es-ES",
  it: "it-IT",
  pt: "pt-PT",
  de: "de-DE",
};

function safeTopic(value: string): Topic {
  return TOPICS.find((topic) => topic === value) ?? "destinations";
}

function toMonitorSource(row: SourceRow): MonitorSource {
  return {
    id: row.id,
    name: row.name,
    url: row.url,
    language: isSupportedLocale(row.language) ? row.language : "en",
    region: row.region || "—",
    category: safeTopic(row.category),
    cadenceDays: isCadenceDays(row.cadence_days) ? row.cadence_days : 7,
    status: row.status === "paused" ? "paused" : "active",
    lastScanAt: row.last_scan_at,
    nextScanAt: row.next_scan_at,
  };
}

function toScanEvent(row: EventRow, sourceName: string): ScanEvent {
  return {
    id: row.id,
    sourceId: row.source_id,
    sourceName,
    pageUrl: row.page_url,
    type: row.event_type === "updated_page" ? "updated_page" : "new_page",
    title: row.title,
    publishedAt: row.published_at,
    theme: safeTopic(row.theme),
    language: isSupportedLocale(row.language) ? row.language : "en",
    summary: row.change_summary,
    occurredAt: row.occurred_at,
  };
}

function toScoutCandidate(row: CandidateRow): ScoutCandidate {
  return {
    id: row.id,
    name: row.name,
    url: row.url,
    language: isSupportedLocale(row.language) ? row.language : "en",
    region: row.region,
    category: safeTopic(row.category),
    description: row.description,
    rationale: row.rationale,
    discoveredAt: row.discovered_at,
    status: row.status === "dismissed" || row.status === "onboarded" ? row.status : "new",
  };
}

function toEditorialPitch(row: PitchRow): EditorialPitch {
  return {
    id: row.id,
    title: row.title,
    destination: row.destination,
    theme: safeTopic(row.theme),
    angle: row.angle,
    brief: row.brief,
    createdAt: row.created_at,
  };
}

async function readWorkspace(userId: string): Promise<WorkspaceData> {
  const [sourceResult, eventResult, candidateResult, pitchResult] = await Promise.all([
    supabase.from("monitor_sources").select("*").eq("owner_id", userId).order("created_at", { ascending: false }).limit(100),
    supabase.from("scan_events").select("*").eq("owner_id", userId).order("occurred_at", { ascending: false }).limit(100),
    supabase.from("scout_candidates").select("*").eq("owner_id", userId).eq("status", "new").order("discovered_at", { ascending: false }).limit(60),
    supabase.from("pitch_briefs").select("*").eq("owner_id", userId).order("created_at", { ascending: false }).limit(20),
  ]);
  if (sourceResult.error || eventResult.error || candidateResult.error || pitchResult.error) {
    throw new Error("Your private workspace could not be loaded.");
  }

  const sources = (sourceResult.data ?? []).map(toMonitorSource);
  const sourceNames = new Map(sources.map((source) => [source.id, source.name]));
  return {
    sources,
    events: (eventResult.data ?? []).map((row) => toScanEvent(row, sourceNames.get(row.source_id) ?? "Publication")),
    candidates: (candidateResult.data ?? []).map(toScoutCandidate),
    pitches: (pitchResult.data ?? []).map(toEditorialPitch),
  };
}

function dateLabel(value: string | null, locale: Locale): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(LOCALE_TAG[locale], { day: "numeric", month: "short" }).format(date);
}

function fullDateLabel(value: string | null, locale: Locale): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(LOCALE_TAG[locale], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(date);
}

function topicIcon(topic: Topic, className = "h-4 w-4") {
  switch (topic) {
    case "destinations": return <Compass className={className} aria-hidden="true" />;
    case "stays": return <Hotel className={className} aria-hidden="true" />;
    case "gastronomy": return <Utensils className={className} aria-hidden="true" />;
    case "wellness": return <HeartPulse className={className} aria-hidden="true" />;
    case "shopping": return <ShoppingBag className={className} aria-hidden="true" />;
  }
}

function freshDraft(locale: Locale): SourceDraft {
  return {
    name: "",
    url: "",
    region: LOCALE_META[locale].region,
    language: locale,
    category: "destinations",
    cadenceDays: 7,
  };
}

function cadenceLabel(locale: Locale, cadence: CadenceDays): string {
  if (cadence === 1) return t(locale, "daily");
  if (cadence === 3) return t(locale, "every3");
  if (cadence === 14) return t(locale, "every2Weeks");
  return t(locale, "weekly");
}

function isPublicWebsite(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.includes(".") && !url.username && !url.password;
  } catch {
    return false;
  }
}

function SourceStatus({ source, locale, scanning }: { source: MonitorSource; locale: Locale; scanning: boolean }) {
  const label = scanning ? t(locale, "scanning") : source.status === "paused" ? t(locale, "paused") : t(locale, "active");
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase ${scanning ? "text-primary" : source.status === "paused" ? "text-muted-foreground" : "text-moss"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${scanning ? "animate-pulse bg-primary motion-reduce:animate-none" : source.status === "paused" ? "bg-muted-foreground" : "bg-moss"}`} aria-hidden="true" />
      {label}
    </span>
  );
}

function LanguageSelect({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  return (
    <Select
      value={locale}
      onValueChange={(value) => {
        const nextLocale = SUPPORTED_LOCALES.find((item) => item === value);
        if (nextLocale) onChange(nextLocale);
      }}
    >
      <SelectTrigger aria-label={tx(locale, "selectLanguage")} className="w-[118px] bg-background">
        <Globe2 className="mr-1 h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {SUPPORTED_LOCALES.map((item) => (
          <SelectItem key={item} value={item}>{LOCALE_META[item].nativeLabel}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function AuthScreen({ locale, onLocaleChange }: { locale: Locale; onLocaleChange: (locale: Locale) => void }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setEmailSent(false);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        if (!data.session) setEmailSent(true);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch {
      setMessage(t(locale, "authError"));
    } finally {
      setBusy(false);
    }
  }

  async function signInWith(provider: "google" | "lovable") {
    setBusy(true);
    setMessage("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
      if ("error" in result && result.error) throw result.error;
    } catch {
      setMessage(t(locale, "authError"));
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 lg:grid-cols-[1.05fr_.95fr]">
        <section className="order-2 flex flex-col justify-between px-5 py-6 sm:px-10 lg:order-1 lg:px-14 lg:py-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-primary text-primary"><Radar className="h-5 w-5" /></span>
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.12em]">FIELDWORK</p>
                <p className="text-xs text-muted-foreground">{t(locale, "brandSubtitle")}</p>
              </div>
            </div>
            <LanguageSelect locale={locale} onChange={onLocaleChange} />
          </div>

          <div className="mx-auto my-12 w-full max-w-xl lg:my-0">
            <p className="mb-4 font-mono text-[11px] uppercase text-primary">{tx(locale, "signInEyebrow")}</p>
            <h1 className="max-w-lg font-serif text-5xl leading-[0.98] text-foreground sm:text-6xl">{t(locale, "authTitle")}</h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">{t(locale, "authLead")}</p>
        <div className="relative mt-8 overflow-hidden rounded-sm">
              <img src={madeiraImage} alt={tx(locale, "madeiraAlt")} className="aspect-[1.8/1] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-panel-night/85 px-4 py-3 text-panel-night-foreground">
                <div>
                  <p className="font-mono text-[10px] uppercase text-panel-night-foreground/70">{tx(locale, "sampleOnlyNote")}</p>
                  <p className="mt-1 font-serif text-xl">{SAMPLE_EVENTS[0]?.title}</p>
                </div>
                <MapPin className="mb-1 h-4 w-4 shrink-0" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><LockKeyhole className="h-3.5 w-3.5" />{tx(locale, "privateAccessNote")}</p>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[10px] uppercase text-muted-foreground">
            <span>FIELD NOTES · 48</span><span>EN · FR · ES · IT · PT · DE</span>
          </div>
        </section>

        <section className="order-1 flex items-center border-t border-border bg-secondary/60 px-5 py-6 sm:px-10 lg:order-2 lg:border-l lg:border-t-0 lg:px-14 lg:py-10">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "liveWorkspace")}</p>
                <h2 className="mt-2 font-serif text-3xl">{mode === "signin" ? t(locale, "signIn") : t(locale, "signUp")}</h2>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-border text-primary"><LockKeyhole className="h-4 w-4" /></span>
            </div>

            {emailSent ? (
              <div role="status" className="border-l-2 border-primary bg-background px-4 py-4 text-sm leading-6">{t(locale, "emailCheck")}</div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" onClick={() => void signInWith("google")} disabled={busy} className="h-11 bg-background">
                    <span className="font-serif text-base">G</span>{t(locale, "continueGoogle")}
                  </Button>
                  <Button variant="outline" onClick={() => void signInWith("lovable")} disabled={busy} className="h-11 bg-background">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">L</span>{t(locale, "continueLovable")}
                  </Button>
                </div>
                <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />{t(locale, "or")}<span className="h-px flex-1 bg-border" /></div>

                <form onSubmit={(event) => void submitEmail(event)} className="space-y-4">
                  <label className="block space-y-2 text-sm" htmlFor="account-email">
                    <span>{t(locale, "email")}</span>
                    <Input id="account-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.currentTarget.value)} />
                  </label>
                  <label className="block space-y-2 text-sm" htmlFor="account-password">
                    <span>{t(locale, "password")}</span>
                    <Input id="account-password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={8} required value={password} onChange={(event) => setPassword(event.currentTarget.value)} />
                  </label>
                  {message && <p role="alert" className="text-sm text-destructive">{message}</p>}
                  <Button type="submit" disabled={busy} className="h-11 w-full">
                  {busy && <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" />}
                    {mode === "signin" ? t(locale, "signIn") : t(locale, "signUp")}
                  </Button>
                </form>
                <Button
                  variant="link"
                  className="mt-4 h-auto w-full whitespace-normal text-center text-sm"
                  onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); setEmailSent(false); }}
                >
                  {mode === "signin" ? t(locale, "switchToSignUp") : t(locale, "switchToSignIn")}
                </Button>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function LoadingScreen({ locale }: { locale: Locale }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6">
      <div role="status" className="flex items-center gap-3 text-sm text-muted-foreground">
        <LoaderCircle className="h-4 w-4 animate-spin text-primary motion-reduce:animate-none" />{t(locale, "authLead")}
      </div>
    </main>
  );
}

function EventList({ events, locale, sample }: { events: ScanEvent[]; locale: Locale; sample: boolean }) {
  const [typeFilter, setTypeFilter] = useState<"all" | "new_page" | "updated_page">("all");
  const [languageFilter, setLanguageFilter] = useState<Locale | "all">("all");
  const [topicFilter, setTopicFilter] = useState<Topic | "all">("all");
  const [search, setSearch] = useState("");
  const filteredEvents = events.filter((event) =>
    (typeFilter === "all" || event.type === typeFilter) &&
    (languageFilter === "all" || event.language === languageFilter) &&
    (topicFilter === "all" || event.theme === topicFilter) &&
    (!search || `${event.title} ${event.sourceName} ${event.summary}`.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <section aria-labelledby="dispatch-heading" className="min-w-0">
      <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase text-muted-foreground">{sample ? tx(locale, "editorialSample") : tx(locale, "liveSignals")}</p>
          <h2 id="dispatch-heading" className="mt-1 font-serif text-3xl">{t(locale, "articleFeed")}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative min-w-36 flex-1 sm:flex-none">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label={t(locale, "allDispatches")} placeholder={t(locale, "allDispatches")} value={search} onChange={(event) => setSearch(event.currentTarget.value)} className="h-9 pl-8 sm:w-44" />
          </div>
          <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as typeof typeFilter)}>
          <SelectTrigger aria-label={t(locale, "allTypes")} className="w-[142px] bg-background"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t(locale, "allTypes")}</SelectItem>
              <SelectItem value="new_page">{t(locale, "newPage")}</SelectItem>
              <SelectItem value="updated_page">{t(locale, "updatedPage")}</SelectItem>
            </SelectContent>
          </Select>
          <Select value={languageFilter} onValueChange={(value) => setLanguageFilter(value === "all" ? "all" : (SUPPORTED_LOCALES.find((item) => item === value) ?? "all"))}>
            <SelectTrigger aria-label={t(locale, "allLanguages")} className="w-[132px] bg-background"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t(locale, "allLanguages")}</SelectItem>
              {SUPPORTED_LOCALES.map((item) => <SelectItem key={item} value={item}>{LOCALE_META[item].nativeLabel}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={topicFilter} onValueChange={(value) => setTopicFilter(value === "all" ? "all" : (TOPICS.find((item) => item === value) ?? "all"))}>
            <SelectTrigger aria-label={tx(locale, "allTopics")} className="w-[142px] bg-background"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{tx(locale, "allTopics")}</SelectItem>
              {TOPICS.map((topic) => <SelectItem key={topic} value={topic}>{topicLabel(locale, topic)}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {sample && <p className="mt-3 font-mono text-[10px] uppercase text-primary">{tx(locale, "sampleOnlyNote")}</p>}
      <div className="divide-y divide-border">
        {filteredEvents.map((event) => (
          <article key={event.id} className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase text-muted-foreground">
                <span className={event.type === "new_page" ? "text-primary" : "text-sea"}>{event.type === "new_page" ? t(locale, "newPage") : t(locale, "updatedPage")}</span>
                <span>{event.sourceName}</span>
                <span>{LOCALE_META[event.language].nativeLabel}</span>
              </div>
              <a href={event.pageUrl} target="_blank" rel="noreferrer" className="group inline-flex max-w-full items-start gap-2 font-serif text-xl leading-tight hover:text-primary">
                <span>{event.title}</span><ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-60" />
              </a>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{event.summary}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">{topicIcon(event.theme, "h-3.5 w-3.5")}{topicLabel(locale, event.theme)}</span>
                <span>{t(locale, "lastChecked")}: {fullDateLabel(event.occurredAt, locale)}</span>
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase text-muted-foreground">{event.publishedAt ? dateLabel(event.publishedAt, locale) : dateLabel(event.occurredAt, locale)}</span>
          </article>
        ))}
        {filteredEvents.length === 0 && <p className="py-10 text-sm text-muted-foreground">{t(locale, "emptyFeed")}</p>}
      </div>
    </section>
  );
}

function SourceList({
  sources,
  locale,
  onAddSample,
  onPause,
  onScan,
  onCadence,
  onDelete,
  scanningId,
}: {
  sources: MonitorSource[];
  locale: Locale;
  onAddSample: (source: MonitorSource) => void;
  onPause: (source: MonitorSource) => void;
  onScan: (source: MonitorSource) => void;
  onCadence: (source: MonitorSource, cadence: CadenceDays) => void;
  onDelete: (source: MonitorSource) => void;
  scanningId: string | null;
}) {
  const savedUrls = new Set(sources.map((source) => source.url.toLowerCase()));
  const entries = [
    ...sources,
    ...SAMPLE_SOURCES.filter((source) => !savedUrls.has(source.url.toLowerCase())),
  ];
  return (
    <section aria-labelledby="sources-heading">
      <div className="flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "liveWorkspace")}</p>
          <h2 id="sources-heading" className="mt-1 font-serif text-3xl">{t(locale, "sourceLibrary")}</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t(locale, "sourceLibraryLead")}</p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">{sources.length} · {t(locale, "trackedSources")}</span>
      </div>
      {sources.length === 0 && <p className="mt-4 border-l-2 border-primary px-4 py-3 text-sm leading-6 text-muted-foreground">{t(locale, "sourcesEmpty")}</p>}
      <div className="divide-y divide-border">
        {entries.map((source) => {
          const sample = Boolean(source.isSample);
          const scanning = scanningId === source.id;
          return (
            <article key={source.id} className="grid gap-4 py-5 lg:grid-cols-[minmax(210px,1.2fr)_minmax(130px,.7fr)_minmax(185px,.9fr)_auto] lg:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl">{source.name}</h3>
                  {sample && <span className="font-mono text-[9px] uppercase text-primary">{tx(locale, "sampleSource")}</span>}
                </div>
                <a href={source.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex max-w-full items-center gap-1 truncate text-xs text-muted-foreground hover:text-primary">
                  <span className="truncate">{source.url.replace(/^https:\/\//, "")}</span><ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
                <p className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground">
                  <span>{source.region}</span><span aria-hidden="true">·</span><span>{LOCALE_META[source.language].nativeLabel}</span><span aria-hidden="true">·</span><span>{topicLabel(locale, source.category)}</span>
                </p>
              </div>
              <div className="space-y-1.5">
                {sample ? <span className="font-mono text-[10px] uppercase text-primary">{tx(locale, "sampleOnlyNote")}</span> : <SourceStatus source={source} locale={locale} scanning={scanning} />}
                <p className="font-mono text-[10px] text-muted-foreground">{t(locale, "lastChecked")}: {dateLabel(source.lastScanAt, locale)}</p>
                <p className="font-mono text-[10px] text-muted-foreground">{t(locale, "nextCheck")}: {sample ? "—" : dateLabel(source.nextScanAt, locale)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {!sample ? (
                  <Select value={String(source.cadenceDays)} onValueChange={(value) => {
                    const cadence = CADENCE_DAYS.find((item) => String(item) === value);
                    if (cadence) onCadence(source, cadence);
                  }}>
                    <SelectTrigger aria-label={t(locale, "sourceInterval")} className="w-[148px] bg-background"><Clock3 className="mr-1 h-3.5 w-3.5 text-muted-foreground" /><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">{t(locale, "daily")}</SelectItem>
                      <SelectItem value="3">{t(locale, "every3")}</SelectItem>
                      <SelectItem value="7">{t(locale, "weekly")}</SelectItem>
                      <SelectItem value="14">{t(locale, "every2Weeks")}</SelectItem>
                    </SelectContent>
                  </Select>
                ) : <span className="font-mono text-[10px] uppercase text-muted-foreground">{cadenceLabel(locale, source.cadenceDays)}</span>}
              </div>
              <div className="flex flex-wrap items-center gap-1 lg:justify-end">
                {sample ? (
                  <Button variant="outline" size="sm" onClick={() => onAddSample(source)}><Plus />{tx(locale, "followSample")}</Button>
                ) : (
                  <>
                    <Button variant="outline" size="sm" onClick={() => onScan(source)} disabled={scanning}>
                      {scanning ? <LoaderCircle className="animate-spin" /> : <Radar />}{t(locale, "scanNow")}
                    </Button>
                    <Button variant="ghost" size="icon" title={source.status === "paused" ? t(locale, "resume") : t(locale, "pause")} aria-label={source.status === "paused" ? t(locale, "resume") : t(locale, "pause")} onClick={() => onPause(source)}>
                      {source.status === "paused" ? <Play /> : <Pause />}
                    </Button>
                    <Button variant="ghost" size="icon" title={tx(locale, "deleteSource")} aria-label={tx(locale, "deleteSource")} onClick={() => onDelete(source)}><X /></Button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-4 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">{tx(locale, "manualChecks")}</p>
    </section>
  );
}

function MarketScout({
  candidates,
  locale,
  onSearch,
  onOnboard,
  onDismiss,
  searching,
  sourceCount,
}: {
  candidates: ScoutCandidate[];
  locale: Locale;
  onSearch: () => void;
  onOnboard: (candidate: ScoutCandidate) => void;
  onDismiss: (candidate: ScoutCandidate) => void;
  searching: boolean;
  sourceCount: number;
}) {
  const list = candidates;
  return (
    <section aria-labelledby="scout-heading">
      <div className="flex flex-col gap-5 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "liveWorkspace")}</p>
          <h2 id="scout-heading" className="mt-1 font-serif text-3xl">{t(locale, "discoverTitle")}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{t(locale, "discoverLead")}</p>
          <p className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground"><Globe2 className="h-3.5 w-3.5" />{tx(locale, "marketSearchNote")}</p>
        </div>
        <Button onClick={onSearch} disabled={searching}>
          {searching ? <LoaderCircle className="animate-spin" /> : <Search />}
          {searching ? tx(locale, "searchingMarkets") : t(locale, "findSources")}
        </Button>
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <h3 className="font-serif text-2xl">{t(locale, "candidates")}</h3>
        <span className="font-mono text-[10px] uppercase text-muted-foreground">{list.length} · EN / FR / ES / IT / PT / DE</span>
      </div>
      {candidates.length === 0 && <p className="mt-2 font-mono text-[10px] uppercase text-primary">{tx(locale, "sampleOnlyNote")}</p>}
      <div className="divide-y divide-border">
        {list.map((candidate) => (
          <article key={candidate.id} className="grid gap-4 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-serif text-xl">{candidate.name}</h4>
                <span className="font-mono text-[10px] uppercase text-muted-foreground">{LOCALE_META[candidate.language].nativeLabel} · {candidate.region}</span>
                {candidate.isSample && <span className="font-mono text-[9px] uppercase text-primary">{tx(locale, "sampleSource")}</span>}
              </div>
              <a href={candidate.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary">{candidate.url.replace(/^https:\/\//, "")}<ArrowUpRight className="h-3 w-3" /></a>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{candidate.description}</p>
              <p className="mt-2 font-mono text-[10px] uppercase text-primary">{topicLabel(locale, candidate.category)} · {candidate.rationale}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => onOnboard(candidate)} disabled={sourceCount > 100}><Plus />{t(locale, "onboard")}</Button>
              <Button variant="ghost" size="icon" title={t(locale, "dismiss")} aria-label={t(locale, "dismiss")} onClick={() => onDismiss(candidate)}><X /></Button>
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="py-10 text-sm text-muted-foreground">{t(locale, "noCandidates")}</p>}
      </div>
    </section>
  );
}

const SEASON_COPY: Record<Locale, string[]> = {
  en: ["Winter sun", "Rest & renewal", "Spring escapes", "Long weekends", "Island season", "Summer stays"],
  fr: ["Soleil d’hiver", "Repos et renouveau", "Escapades de printemps", "Week-ends prolongés", "Saison des îles", "Séjours d’été"],
  es: ["Sol de invierno", "Descanso y renovación", "Escapadas de primavera", "Puentes largos", "Temporada de islas", "Estancias de verano"],
  it: ["Sole d’inverno", "Riposo e rinascita", "Fughe di primavera", "Ponti lunghi", "Stagione delle isole", "Soggiorni estivi"],
  pt: ["Sol de inverno", "Descanso e renovação", "Escapadas de primavera", "Fins de semana longos", "Época das ilhas", "Estadias de verão"],
  de: ["Wintersonne", "Ruhe und Erneuerung", "Frühlingsauszeiten", "Lange Wochenenden", "Inselsaison", "Sommeraufenthalte"],
};

function signalLabel(locale: Locale, signal: string): string {
  const labels: Record<Locale, Record<string, string>> = {
    en: { New: "New", Updated: "Updated", Early: "Early", Quiet: "Quiet" },
    fr: { New: "Nouveau", Updated: "Actualisé", Early: "En avance", Quiet: "Discret" },
    es: { New: "Nuevo", Updated: "Actualizado", Early: "Temprano", Quiet: "Discreto" },
    it: { New: "Nuovo", Updated: "Aggiornato", Early: "In anticipo", Quiet: "Discreto" },
    pt: { New: "Novo", Updated: "Atualizado", Early: "Antecipado", Quiet: "Discreto" },
    de: { New: "Neu", Updated: "Aktualisiert", Early: "Früh", Quiet: "Ruhig" },
  };
  return labels[locale][signal] ?? signal;
}

function Intelligence({ locale, sources, events }: { locale: Locale; sources: MonitorSource[]; events: ScanEvent[] }) {
  return (
    <div className="space-y-12">
      <section aria-labelledby="coverage-heading">
        <div className="flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "editorialSample")}</p>
            <h2 id="coverage-heading" className="mt-1 font-serif text-3xl">{t(locale, "coverageTitle")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t(locale, "coverageLead")}</p>
          </div>
          <span className="font-mono text-[10px] uppercase text-muted-foreground">{sources.length} {t(locale, "trackedSources")} · {events.length} {t(locale, "newSignals")}</span>
        </div>
        <p className="mt-4 border-l-2 border-primary px-4 py-2 text-xs leading-5 text-muted-foreground">{tx(locale, "noLiveCoverage")}</p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[690px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border font-mono text-[10px] uppercase text-muted-foreground">
                <th scope="col" className="pb-3 pr-4 font-normal">{tx(locale, "allTopics")}</th>
                {COVERAGE_PUBLICATIONS.map((name) => <th key={name} scope="col" className="px-2 pb-3 text-center font-normal">{name}</th>)}
                <th scope="col" className="pb-3 pl-3 font-normal">{t(locale, "openTerritory")}</th>
              </tr>
            </thead>
            <tbody>
              {COVERAGE_MATRIX.map((row) => (
                <tr key={row.topic} className="border-b border-border/70">
                  <th scope="row" className="py-3 pr-4 font-medium"><span className="flex items-center gap-2">{topicIcon(row.topic, "h-3.5 w-3.5 text-primary")}{topicLabel(locale, row.topic)}</span></th>
                  {row.values.map((value, index) => <td key={`${row.topic}-${index}`} className="px-2 py-3 text-center"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-moss-soft font-mono text-[10px] text-accent-foreground">{value}</span></td>)}
                  <td className="py-3 pl-3 font-serif text-sm text-primary">{row.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="season-heading">
          <div className="border-b border-border pb-4">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "editorialSample")}</p>
            <h2 id="season-heading" className="mt-1 font-serif text-3xl">{t(locale, "seasonalTitle")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t(locale, "seasonalLead")}</p>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">{tx(locale, "noLiveSeasonal")}</p>
          <ol className="mt-4 divide-y divide-border">
            {SEASONAL_WINDOWS.map((window, index) => (
              <li key={`${window.month}-${window.topic}`} className="grid grid-cols-[52px_1fr_auto] items-center gap-3 py-3">
                <span className="font-mono text-xs uppercase text-primary">{window.month}</span>
                <span className="font-serif text-lg">{SEASON_COPY[locale][index] ?? window.topic}</span>
                <span className="font-mono text-[9px] uppercase text-muted-foreground">{signalLabel(locale, window.signal)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="brand-heading">
          <div className="border-b border-border pb-4">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "editorialSample")}</p>
            <h2 id="brand-heading" className="mt-1 font-serif text-3xl">{t(locale, "brandTitle")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t(locale, "brandLead")}</p>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">{tx(locale, "noLiveBrands")}</p>
          <div className="mt-4 divide-y divide-border">
            {BRAND_SIGNALS.map((brand) => (
              <div key={brand.name} className="flex items-center justify-between gap-4 py-4">
                <div><h3 className="font-serif text-xl">{brand.name}</h3><p className="mt-1 font-mono text-[10px] uppercase text-muted-foreground">{brand.places}</p></div>
                <div className="text-right"><p className="font-serif text-2xl text-primary">{brand.mentions}</p><p className="font-mono text-[9px] uppercase text-muted-foreground">{topicLabel(locale, brand.type)}</p></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function PitchAssistant({
  locale,
  userId,
  pitches,
  onSaved,
}: {
  locale: Locale;
  userId: string;
  pitches: EditorialPitch[];
  onSaved: () => Promise<void>;
}) {
  const [destination, setDestination] = useState("");
  const [theme, setTheme] = useState<Topic>("destinations");
  const [draft, setDraft] = useState<PitchDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const generate = useServerFn(generateEditorialPitch);

  async function createPitch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (destination.trim().length < 2) { setMessage(tx(locale, "pitchSubjectRequired")); return; }
    setBusy(true);
    setMessage("");
    setDraft(null);
    try {
      setDraft(await generate({ data: { destination: destination.trim(), theme, locale } }));
    } catch {
      setMessage(t(locale, "pitchError"));
    } finally {
      setBusy(false);
    }
  }

  async function savePitch() {
    if (!draft) return;
    const { error } = await supabase.from("pitch_briefs").insert({
      owner_id: userId,
      title: draft.title,
      destination: draft.destination,
      theme: draft.theme,
      angle: draft.angle,
      brief: draft.brief,
    });
    if (error) { setMessage(t(locale, "pitchError")); return; }
    setMessage(tx(locale, "pitchSaved"));
    setDraft(null);
    await onSaved();
  }

  async function copyPitch() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`${draft.title}\n\n${draft.angle}\n\n${draft.brief}`);
      setCopied(true);
    } catch {
      setMessage(t(locale, "pitchError"));
    }
  }

  return (
    <section aria-labelledby="pitch-heading" className="border-t border-border pt-10">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="font-mono text-[10px] uppercase text-primary">{tx(locale, "liveSignals")}</p>
          <h2 id="pitch-heading" className="mt-1 font-serif text-3xl">{t(locale, "pitchTitle")}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{t(locale, "pitchLead")}</p>
          <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground"><Sparkles className="h-3.5 w-3.5 text-primary" />{t(locale, "generatePitch")}</p>
        </div>
        <div>
          <form onSubmit={(event) => void createPitch(event)} className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px_auto] sm:items-end">
            <label htmlFor="pitch-destination" className="space-y-2 text-sm">
              <span>{t(locale, "destination")}</span>
              <Input id="pitch-destination" value={destination} onChange={(event) => setDestination(event.currentTarget.value)} maxLength={160} required />
            </label>
            <label htmlFor="pitch-theme" className="space-y-2 text-sm">
              <span>{t(locale, "pitchTheme")}</span>
              <Select value={theme} onValueChange={(value) => setTheme(TOPICS.find((item) => item === value) ?? "destinations")}>
                <SelectTrigger id="pitch-theme" className="bg-background"><SelectValue /></SelectTrigger>
                <SelectContent>{TOPICS.map((topic) => <SelectItem key={topic} value={topic}>{topicLabel(locale, topic)}</SelectItem>)}</SelectContent>
              </Select>
            </label>
            <Button type="submit" disabled={busy} className="sm:mb-0">
              {busy ? <LoaderCircle className="animate-spin" /> : <Sparkles />}{busy ? t(locale, "pitchGenerating") : t(locale, "generatePitch")}
            </Button>
          </form>
          {message && <p role="status" className="mt-4 text-sm text-muted-foreground">{message}</p>}
          {draft && (
            <article className="mt-6 border-l-2 border-primary bg-secondary/50 px-5 py-5">
              <p className="font-mono text-[10px] uppercase text-primary">{t(locale, "angle")}</p>
              <h3 className="mt-2 font-serif text-2xl">{draft.title}</h3>
              <p className="mt-2 font-serif text-xl leading-snug">{draft.angle}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{draft.brief}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button onClick={() => void savePitch()}><Check />{t(locale, "savePitch")}</Button>
                <Button variant="outline" onClick={() => void copyPitch()}>{copied ? <Check /> : <BookOpen />}{copied ? t(locale, "copied") : t(locale, "copyBrief")}</Button>
              </div>
            </article>
          )}
          {pitches.length > 0 && (
            <div className="mt-8 border-t border-border pt-5">
              <h3 className="font-serif text-xl">{t(locale, "brief")}</h3>
              <div className="mt-3 divide-y divide-border">
                {pitches.slice(0, 3).map((pitch) => <article key={pitch.id} className="py-3"><h4 className="font-serif text-lg">{pitch.title}</h4><p className="mt-1 text-sm text-muted-foreground">{pitch.destination} · {topicLabel(locale, pitch.theme)}</p><p className="mt-2 text-sm leading-5">{pitch.angle}</p></article>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SourceDialog({
  open,
  locale,
  initialDraft,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  locale: Locale;
  initialDraft: SourceDraft;
  onOpenChange: (open: boolean) => void;
  onSave: (draft: SourceDraft) => void;
}) {
  const [draft, setDraft] = useState(initialDraft);
  const [error, setError] = useState("");
  useEffect(() => { if (open) { setDraft(initialDraft); setError(""); } }, [initialDraft, open]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = draft.name.trim();
    const url = draft.url.trim();
    if (!name || !isPublicWebsite(url)) { setError(t(locale, "urlInvalid")); return; }
    onSave({ ...draft, name, url, region: draft.region.trim() });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{t(locale, "addSource")}</DialogTitle>
          <DialogDescription>{t(locale, "sourceLibraryLead")}</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="source-name" className="space-y-2 text-sm sm:col-span-2"><span>{t(locale, "sourceName")}</span><Input id="source-name" value={draft.name} onChange={(event) => { const name = event.currentTarget.value; setDraft((current) => ({ ...current, name })); }} maxLength={140} required /></label>
          <label htmlFor="source-url" className="space-y-2 text-sm sm:col-span-2"><span>{t(locale, "sourceUrl")}</span><Input id="source-url" type="url" placeholder="https://…" value={draft.url} onChange={(event) => { const url = event.currentTarget.value; setDraft((current) => ({ ...current, url })); }} required /></label>
          <label htmlFor="source-region" className="space-y-2 text-sm"><span>{t(locale, "sourceRegion")}</span><Input id="source-region" value={draft.region} onChange={(event) => { const region = event.currentTarget.value; setDraft((current) => ({ ...current, region })); }} maxLength={120} /></label>
          <label htmlFor="source-language" className="space-y-2 text-sm"><span>{t(locale, "sourceLanguage")}</span><Select value={draft.language} onValueChange={(value) => setDraft((current) => ({ ...current, language: SUPPORTED_LOCALES.find((item) => item === value) ?? current.language }))}><SelectTrigger id="source-language"><SelectValue /></SelectTrigger><SelectContent>{SUPPORTED_LOCALES.map((item) => <SelectItem key={item} value={item}>{LOCALE_META[item].nativeLabel}</SelectItem>)}</SelectContent></Select></label>
          <label htmlFor="source-category" className="space-y-2 text-sm"><span>{t(locale, "sourceTopic")}</span><Select value={draft.category} onValueChange={(value) => setDraft((current) => ({ ...current, category: TOPICS.find((item) => item === value) ?? current.category }))}><SelectTrigger id="source-category"><SelectValue /></SelectTrigger><SelectContent>{TOPICS.map((topic) => <SelectItem key={topic} value={topic}>{topicLabel(locale, topic)}</SelectItem>)}</SelectContent></Select></label>
          <label htmlFor="source-cadence" className="space-y-2 text-sm"><span>{t(locale, "sourceInterval")}</span><Select value={String(draft.cadenceDays)} onValueChange={(value) => setDraft((current) => ({ ...current, cadenceDays: CADENCE_DAYS.find((item) => String(item) === value) ?? current.cadenceDays }))}><SelectTrigger id="source-cadence"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="1">{t(locale, "daily")}</SelectItem><SelectItem value="3">{t(locale, "every3")}</SelectItem><SelectItem value="7">{t(locale, "weekly")}</SelectItem><SelectItem value="14">{t(locale, "every2Weeks")}</SelectItem></SelectContent></Select></label>
          {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
          <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>{t(locale, "cancel")}</Button>
            <Button type="submit"><Plus />{t(locale, "save")}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function WorkspaceError({ locale, onRetry }: { locale: Locale; onRetry: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6">
      <section className="max-w-md text-center">
        <p className="font-mono text-[10px] uppercase text-primary">FIELDWORK</p>
        <h1 className="mt-3 font-serif text-3xl">{t(locale, "authError")}</h1>
        <Button className="mt-5" onClick={onRetry}>{t(locale, "scanNow")}</Button>
      </section>
    </main>
  );
}

export function MonitoringWorkspace() {
  const { ready, user } = useWorkspaceAuth();
  const [locale, setLocale] = useState<Locale>("en");
  const [section, setSection] = useState<Section>("radar");
  const [sourceDialogOpen, setSourceDialogOpen] = useState(false);
  const [draftKey, setDraftKey] = useState(0);
  const [scanningId, setScanningId] = useState<string | null>(null);
  const [scoutBusy, setScoutBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [dismissedSamples, setDismissedSamples] = useState<string[]>([]);
  const queryClient = useQueryClient();
  const queryKey = [QUERY_KEY, user?.id ?? "signed-out"];
  const workspaceQuery = useQuery({
    queryKey,
    enabled: Boolean(user?.id),
    queryFn: () => user ? readWorkspace(user.id) : Promise.resolve(EMPTY_WORKSPACE),
  });
  const sourceDialogDraft = useMemo(() => freshDraft(locale), [locale, draftKey]);
  const scan = useServerFn(scanSource);
  const scout = useServerFn(discoverSources);
  const workspace = workspaceQuery.data ?? EMPTY_WORKSPACE;

  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  async function refreshWorkspace() {
    await queryClient.invalidateQueries({ queryKey });
  }

  async function saveSource(draft: SourceDraft) {
    if (!user) return;
    const normalized = draft.url.trim().replace(/\/$/, "");
    const { error } = await supabase.from("monitor_sources").insert({
      owner_id: user.id,
      name: draft.name.trim(),
      url: normalized,
      region: draft.region.trim(),
      language: draft.language,
      category: draft.category,
      cadence_days: draft.cadenceDays,
      status: "active",
      next_scan_at: nextScheduledAt(new Date(), draft.cadenceDays).toISOString(),
    });
    if (error) { setNotice(t(locale, "scanError")); return; }
    setNotice(tx(locale, "sourceAdded"));
    setSourceDialogOpen(false);
    await refreshWorkspace();
  }

  async function addSampleSource(source: MonitorSource) {
    await saveSource({
      name: source.name,
      url: source.url,
      region: source.region,
      language: source.language,
      category: source.category,
      cadenceDays: source.cadenceDays,
    });
  }

  async function updateSourceStatus(source: MonitorSource) {
    if (!user || source.isSample) return;
    const paused = source.status === "active";
    const update = paused
      ? { status: "paused" }
      : { status: "active", next_scan_at: nextScheduledAt(new Date(), source.cadenceDays).toISOString() };
    const { error } = await supabase.from("monitor_sources").update(update).eq("id", source.id).eq("owner_id", user.id);
    if (error) { setNotice(t(locale, "scanError")); return; }
    setNotice(paused ? tx(locale, "sourcePaused") : tx(locale, "sourceResumed"));
    await refreshWorkspace();
  }

  async function updateCadence(source: MonitorSource, cadence: CadenceDays) {
    if (!user || source.isSample) return;
    const { error } = await supabase.from("monitor_sources").update({
      cadence_days: cadence,
      next_scan_at: nextScheduledAt(new Date(), cadence).toISOString(),
    }).eq("id", source.id).eq("owner_id", user.id);
    if (error) { setNotice(t(locale, "scanError")); return; }
    setNotice(tx(locale, "cadenceSaved"));
    await refreshWorkspace();
  }

  async function deleteSource(source: MonitorSource) {
    if (!user || source.isSample) return;
    const { error } = await supabase.from("monitor_sources").delete().eq("id", source.id).eq("owner_id", user.id);
    if (error) { setNotice(t(locale, "scanError")); return; }
    setNotice(tx(locale, "sourceRemoved"));
    await refreshWorkspace();
  }

  async function runScan(source: MonitorSource) {
    if (source.isSample) return;
    setScanningId(source.id);
    setNotice("");
    try {
      const result = await scan({ data: { sourceId: source.id } });
      setNotice(`${t(locale, "scanComplete")} ${result.newPages} · ${t(locale, "newPage")}, ${result.updatedPages} · ${t(locale, "updatedPage")}`);
      await refreshWorkspace();
    } catch {
      setNotice(t(locale, "scanError"));
    } finally {
      setScanningId(null);
    }
  }

  async function runDueScans() {
    const due = workspace.sources.filter((source) => source.status === "active" && Date.parse(source.nextScanAt) <= Date.now());
    if (due.length === 0) { setNotice(tx(locale, "nothingDue")); return; }
    for (const source of due) await runScan(source);
  }

  async function runScout() {
    setScoutBusy(true);
    setNotice("");
    try {
      const discovered = await scout();
      await refreshWorkspace();
      setNotice(discovered.length > 0 ? `${discovered.length} · ${t(locale, "candidates")}` : t(locale, "noCandidates"));
    } catch {
      setNotice(t(locale, "scanError"));
    } finally {
      setScoutBusy(false);
    }
  }

  async function onboardCandidate(candidate: ScoutCandidate) {
    if (!user) return;
    const { error: sourceError } = await supabase.from("monitor_sources").insert({
      owner_id: user.id,
      name: candidate.name,
      url: candidate.url,
      region: candidate.region,
      language: candidate.language,
      category: candidate.category,
      cadence_days: 7,
      status: "active",
      next_scan_at: nextScheduledAt(new Date(), 7).toISOString(),
    });
    if (sourceError) { setNotice(t(locale, "scanError")); return; }
    if (!candidate.isSample) {
      const { error: candidateError } = await supabase.from("scout_candidates").update({ status: "onboarded" }).eq("id", candidate.id).eq("owner_id", user.id);
      if (candidateError) { setNotice(t(locale, "scanError")); return; }
    }
    setNotice(tx(locale, "candidateAdded"));
    await refreshWorkspace();
  }

  async function dismissCandidate(candidate: ScoutCandidate) {
    if (!user) return;
    if (candidate.isSample) {
      setDismissedSamples((items) => [...items, candidate.id]);
    } else {
      const { error } = await supabase.from("scout_candidates").update({ status: "dismissed" }).eq("id", candidate.id).eq("owner_id", user.id);
      if (error) { setNotice(t(locale, "scanError")); return; }
      await refreshWorkspace();
    }
    setNotice(tx(locale, "candidateDismissed"));
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setNotice(t(locale, "authError"));
    } catch {
      setNotice(t(locale, "authError"));
    }
  }

  function showSourceDialog() {
    setDraftKey((value) => value + 1);
    setSourceDialogOpen(true);
  }

  if (!ready) return <LoadingScreen locale={locale} />;
  if (!user) return <AuthScreen locale={locale} onLocaleChange={setLocale} />;
  if (workspaceQuery.isPending) return <LoadingScreen locale={locale} />;
  if (workspaceQuery.error) return <WorkspaceError locale={locale} onRetry={() => void workspaceQuery.refetch()} />;

  const sampleEvents = workspace.events.length === 0;
  const eventItems = sampleEvents ? SAMPLE_EVENTS : workspace.events;
  const navigation: { id: Section; label: string; icon: ReactNode }[] = [
    { id: "radar", label: t(locale, "radar"), icon: <Radar /> },
    { id: "sources", label: t(locale, "sources"), icon: <Globe2 /> },
    { id: "dispatches", label: t(locale, "dispatches"), icon: <BookOpen /> },
    { id: "scout", label: t(locale, "scout"), icon: <Search /> },
    { id: "intelligence", label: t(locale, "intelligence"), icon: <Activity /> },
  ];
  const currentLabel = navigation.find((item) => item.id === section)?.label ?? t(locale, "radar");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-7">
          <div className="flex min-h-[76px] items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-primary text-primary"><Radar className="h-5 w-5" /></span>
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.1em]">FIELDWORK</p>
                <p className="truncate text-xs text-muted-foreground">{t(locale, "brandSubtitle")}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              <span className="hidden max-w-40 truncate font-mono text-[10px] uppercase text-muted-foreground md:block">{tx(locale, "privateAccount")}</span>
              <LanguageSelect locale={locale} onChange={setLocale} />
              <Button variant="ghost" size="icon" aria-label={t(locale, "signOut")} title={t(locale, "signOut")} onClick={() => void signOut()}><LogOut /></Button>
            </div>
          </div>
          <nav aria-label={t(locale, "brandSubtitle")} className="-mb-px flex gap-1 overflow-x-auto">
            {navigation.map((item) => (
              <Button key={item.id} variant="ghost" onClick={() => { setSection(item.id); setNotice(""); }} className={`h-11 shrink-0 rounded-none border-b-2 px-3 text-xs ${section === item.id ? "border-primary text-foreground" : "border-transparent text-muted-foreground"}`}>
                {item.icon}{item.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] px-4 pb-16 sm:px-7">
        {notice && <p role="status" className="mt-4 border-l-2 border-primary bg-secondary/70 px-4 py-3 text-sm">{notice}</p>}

        {section === "radar" && (
          <>
            <section className="grid gap-7 border-b border-border py-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-10">
              <div>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{t(locale, "issue")}</p>
                <h1 className="mt-4 max-w-2xl font-serif text-5xl leading-[0.98] sm:text-6xl">{t(locale, "heroTitle")}</h1>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">{t(locale, "heroLead")}</p>
                <p className="mt-5 font-script text-3xl text-primary">{tx(locale, "editorFieldNote")}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button onClick={() => setSection("sources")}><Plus />{t(locale, "addSource")}</Button>
                  <Button variant="outline" onClick={() => void runDueScans()} disabled={scanningId !== null}><Radar />{t(locale, "scanAll")}</Button>
                </div>
              </div>
              <figure className="relative overflow-hidden rounded-sm">
                <img src={madeiraImage} alt={tx(locale, "madeiraAlt")} className="aspect-[1.8/1] w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-panel-night/85 px-4 py-3 text-panel-night-foreground">
                  <div><p className="font-mono text-[10px] uppercase text-panel-night-foreground/70">{tx(locale, "sampleOnlyNote")}</p><p className="mt-1 font-serif text-xl">{tx(locale, "madeiraCaption")}</p></div>
                  <MapPin className="mb-1 h-4 w-4 shrink-0" aria-hidden="true" />
                </figcaption>
              </figure>
            </section>

            <section aria-label={t(locale, "trackedSources")} className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6"><p className="font-mono text-[10px] uppercase text-muted-foreground">{t(locale, "trackedSources")}</p><p className="mt-1 font-serif text-3xl">{workspace.sources.length}</p></div>
              <div className="py-4 sm:px-6"><p className="font-mono text-[10px] uppercase text-muted-foreground">{t(locale, "newSignals")}</p><p className="mt-1 font-serif text-3xl">{workspace.events.length}</p></div>
              <div className="py-4 sm:pl-6"><p className="font-mono text-[10px] uppercase text-muted-foreground">{t(locale, "coverageGaps")}</p><p className="mt-1 font-serif text-3xl">{COVERAGE_MATRIX.length}</p></div>
            </section>
          </>
        )}

        <div className="flex flex-col gap-4 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase text-muted-foreground">{tx(locale, "liveWorkspace")} <span className="px-2 text-border">/</span>{currentLabel}</p>
          {workspace.sources.length === 0 && <span className="font-mono text-[10px] uppercase text-primary">{tx(locale, "sampleOnlyNote")}</span>}
        </div>

        {section === "radar" && (
          <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,.75fr)]">
            <EventList events={eventItems} locale={locale} sample={sampleEvents} />
            <aside className="self-start bg-panel-night px-5 py-5 text-panel-night-foreground">
              <div className="flex items-center justify-between gap-3"><p className="font-mono text-[10px] uppercase text-panel-night-foreground/70">{tx(locale, "recentSignals")}</p><Clock3 className="h-4 w-4 text-primary" /></div>
              <h2 className="mt-3 font-serif text-2xl">{t(locale, "nextCheck")}</h2>
              {workspace.sources.length === 0 ? (
                <p className="mt-3 text-sm leading-6 text-panel-night-foreground/75">{tx(locale, "manualChecks")}</p>
              ) : (
                <div className="mt-4 divide-y divide-panel-night-foreground/15">
                  {workspace.sources.filter((source) => source.status === "active").slice(0, 5).map((source) => (
                    <div key={source.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0"><p className="truncate font-serif text-lg">{source.name}</p><p className="font-mono text-[10px] text-panel-night-foreground/65">{cadenceLabel(locale, source.cadenceDays)}</p></div>
                      <Button variant="ghost" size="icon" title={t(locale, "scanNow")} aria-label={`${t(locale, "scanNow")}: ${source.name}`} onClick={() => void runScan(source)} disabled={scanningId !== null} className="shrink-0 text-panel-night-foreground hover:text-primary">{scanningId === source.id ? <LoaderCircle className="animate-spin" /> : <Play />}</Button>
                    </div>
                  ))}
                  {workspace.sources.every((source) => source.status === "paused") && <p className="py-3 text-sm text-panel-night-foreground/70">{tx(locale, "nothingDue")}</p>}
                </div>
              )}
              <div className="mt-5 border-t border-panel-night-foreground/20 pt-4">
                <p className="font-mono text-[10px] uppercase text-panel-night-foreground/65">{tx(locale, "manualChecks")}</p>
                <Button variant="outline" className="mt-4 w-full border-panel-night-foreground/30 bg-transparent text-panel-night-foreground hover:bg-panel-night-foreground/10" onClick={() => setSection("sources")}><Globe2 />{t(locale, "sourceLibrary")}</Button>
              </div>
            </aside>
          </div>
        )}

        {section === "sources" && (
          <div className="py-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">{tx(locale, "manualChecks")}</p>
              <Button onClick={showSourceDialog}><Plus />{t(locale, "addSource")}</Button>
            </div>
            <SourceList
              sources={workspace.sources}
              locale={locale}
              onAddSample={(source) => void addSampleSource(source)}
              onPause={(source) => void updateSourceStatus(source)}
              onScan={(source) => void runScan(source)}
              onCadence={(source, cadence) => void updateCadence(source, cadence)}
              onDelete={(source) => void deleteSource(source)}
              scanningId={scanningId}
            />
          </div>
        )}

        {section === "dispatches" && <div className="py-8"><EventList events={eventItems} locale={locale} sample={sampleEvents} /></div>}

        {section === "scout" && (
          <div className="py-8">
            <MarketScout
              candidates={[...workspace.candidates, ...SAMPLE_CANDIDATES.filter((candidate) => !dismissedSamples.includes(candidate.id))]}
              locale={locale}
              onSearch={() => void runScout()}
              onOnboard={(candidate) => void onboardCandidate(candidate)}
              onDismiss={(candidate) => void dismissCandidate(candidate)}
              searching={scoutBusy}
              sourceCount={workspace.sources.length}
            />
          </div>
        )}

        {section === "intelligence" && (
          <div className="space-y-12 py-8">
            <Intelligence locale={locale} sources={workspace.sources} events={workspace.events} />
            <PitchAssistant locale={locale} userId={user.id} pitches={workspace.pitches} onSaved={refreshWorkspace} />
          </div>
        )}
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-2 px-4 py-5 font-mono text-[10px] uppercase text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <span>FIELDWORK · {tx(locale, "liveWorkspace")}</span><span>{tx(locale, "manualChecks")}</span>
        </div>
      </footer>

      <SourceDialog
        key={draftKey}
        open={sourceDialogOpen}
        locale={locale}
        initialDraft={sourceDialogDraft}
        onOpenChange={setSourceDialogOpen}
        onSave={(draft) => void saveSource(draft)}
      />
    </div>
  );
}