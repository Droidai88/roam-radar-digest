export const SUPPORTED_LOCALES = ["en", "fr", "es", "it", "pt", "de"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const CADENCE_DAYS = [1, 3, 7, 14] as const;
export type CadenceDays = (typeof CADENCE_DAYS)[number];

export const TOPICS = ["destinations", "stays", "gastronomy", "wellness", "shopping"] as const;
export type Topic = (typeof TOPICS)[number];

export type SourceStatus = "active" | "paused";

export type MonitorSource = {
  id: string;
  name: string;
  url: string;
  language: Locale;
  region: string;
  category: Topic;
  cadenceDays: CadenceDays;
  status: SourceStatus;
  lastScanAt: string | null;
  nextScanAt: string;
  isSample?: boolean;
};

export type ScanEvent = {
  id: string;
  sourceId: string;
  sourceName: string;
  pageUrl: string;
  type: "new_page" | "updated_page";
  title: string;
  publishedAt: string | null;
  theme: Topic;
  language: Locale;
  summary: string;
  occurredAt: string;
  isSample?: boolean;
};

export type ScoutCandidate = {
  id: string;
  name: string;
  url: string;
  language: Locale;
  region: string;
  category: Topic;
  description: string;
  rationale: string;
  discoveredAt: string;
  status: "new" | "onboarded" | "dismissed";
  isSample?: boolean;
};

export type EditorialPitch = {
  id: string;
  title: string;
  destination: string;
  theme: Topic;
  angle: string;
  brief: string;
  createdAt: string;
};

export const LOCALE_META: Record<Locale, { label: string; nativeLabel: string; region: string }> = {
  en: { label: "English", nativeLabel: "English", region: "United Kingdom" },
  fr: { label: "French", nativeLabel: "Français", region: "France" },
  es: { label: "Spanish", nativeLabel: "Español", region: "Spain" },
  it: { label: "Italian", nativeLabel: "Italiano", region: "Italy" },
  pt: { label: "Portuguese", nativeLabel: "Português", region: "Portugal" },
  de: { label: "German", nativeLabel: "Deutsch", region: "Germany" },
};

export const SAMPLE_SOURCES: MonitorSource[] = [
  {
    id: "sample-cn-traveller",
    name: "Condé Nast Traveller",
    url: "https://www.cntraveller.com",
    language: "en",
    region: "United Kingdom",
    category: "destinations",
    cadenceDays: 1,
    status: "active",
    lastScanAt: "2026-11-28T00:40:00.000Z",
    nextScanAt: "2026-11-28T06:00:00.000Z",
    isSample: true,
  },
  {
    id: "sample-afar",
    name: "AFAR",
    url: "https://www.afar.com",
    language: "en",
    region: "United States",
    category: "destinations",
    cadenceDays: 3,
    status: "active",
    lastScanAt: "2026-11-27T13:15:00.000Z",
    nextScanAt: "2026-11-30T13:15:00.000Z",
    isSample: true,
  },
  {
    id: "sample-yonder",
    name: "YONDER",
    url: "https://www.yonder.fr",
    language: "fr",
    region: "France",
    category: "stays",
    cadenceDays: 7,
    status: "active",
    lastScanAt: "2026-11-26T09:30:00.000Z",
    nextScanAt: "2026-12-03T09:30:00.000Z",
    isSample: true,
  },
  {
    id: "sample-figaro-voyage",
    name: "Le Figaro Voyage",
    url: "https://www.lefigaro.fr/voyages",
    language: "fr",
    region: "France",
    category: "gastronomy",
    cadenceDays: 1,
    status: "active",
    lastScanAt: "2026-11-28T02:10:00.000Z",
    nextScanAt: "2026-11-29T02:10:00.000Z",
    isSample: true,
  },
  {
    id: "sample-traveler-es",
    name: "Condé Nast Traveler España",
    url: "https://www.traveler.es",
    language: "es",
    region: "Spain",
    category: "wellness",
    cadenceDays: 3,
    status: "active",
    lastScanAt: "2026-11-27T16:00:00.000Z",
    nextScanAt: "2026-11-30T16:00:00.000Z",
    isSample: true,
  },
  {
    id: "sample-national-geographic-es",
    name: "Viajes National Geographic",
    url: "https://viajes.nationalgeographic.com.es",
    language: "es",
    region: "Spain",
    category: "destinations",
    cadenceDays: 7,
    status: "active",
    lastScanAt: "2026-11-23T12:15:00.000Z",
    nextScanAt: "2026-11-30T12:15:00.000Z",
    isSample: true,
  },
  {
    id: "sample-dove",
    name: "Dove Viaggi",
    url: "https://www.dove.it",
    language: "it",
    region: "Italy",
    category: "shopping",
    cadenceDays: 14,
    status: "paused",
    lastScanAt: "2026-11-13T08:30:00.000Z",
    nextScanAt: "2026-11-27T08:30:00.000Z",
    isSample: true,
  },
  {
    id: "sample-traveller-italia",
    name: "Traveller Italia",
    url: "https://www.travelleritalia.it",
    language: "it",
    region: "Italy",
    category: "stays",
    cadenceDays: 3,
    status: "active",
    lastScanAt: "2026-11-26T21:40:00.000Z",
    nextScanAt: "2026-11-29T21:40:00.000Z",
    isSample: true,
  },
  {
    id: "sample-fugas",
    name: "Fugas · Público",
    url: "https://www.publico.pt/fugas",
    language: "pt",
    region: "Portugal",
    category: "gastronomy",
    cadenceDays: 1,
    status: "active",
    lastScanAt: "2026-11-27T22:15:00.000Z",
    nextScanAt: "2026-11-28T22:15:00.000Z",
    isSample: true,
  },
  {
    id: "sample-volta-ao-mundo",
    name: "Volta ao Mundo",
    url: "https://www.voltaaomundo.pt",
    language: "pt",
    region: "Portugal",
    category: "destinations",
    cadenceDays: 7,
    status: "active",
    lastScanAt: "2026-11-22T11:00:00.000Z",
    nextScanAt: "2026-11-29T11:00:00.000Z",
    isSample: true,
  },
  {
    id: "sample-geo-saison",
    name: "GEO Saison",
    url: "https://www.geo.de/magazine/geo-saison",
    language: "de",
    region: "Germany",
    category: "wellness",
    cadenceDays: 14,
    status: "active",
    lastScanAt: "2026-11-14T10:00:00.000Z",
    nextScanAt: "2026-11-28T10:00:00.000Z",
    isSample: true,
  },
  {
    id: "sample-falstaff-travel",
    name: "Falstaff Travel",
    url: "https://www.falstaff.com/de/reise",
    language: "de",
    region: "Germany",
    category: "gastronomy",
    cadenceDays: 3,
    status: "active",
    lastScanAt: "2026-11-27T06:30:00.000Z",
    nextScanAt: "2026-11-30T06:30:00.000Z",
    isSample: true,
  },
];

export const SAMPLE_EVENTS: ScanEvent[] = [
  {
    id: "sample-event-1",
    sourceId: "sample-cn-traveller",
    sourceName: "Condé Nast Traveller",
    pageUrl: "https://www.cntraveller.com/article/madeira-winter-sun",
    type: "new_page",
    title: "Madeira, beyond the winter sun",
    publishedAt: "2026-11-28T01:20:00.000Z",
    theme: "destinations",
    language: "en",
    summary: "A newly mapped island guide places the north coast ahead of the familiar resort trail.",
    occurredAt: "2026-11-28T01:24:00.000Z",
    isSample: true,
  },
  {
    id: "sample-event-2",
    sourceId: "sample-yonder",
    sourceName: "YONDER",
    pageUrl: "https://www.yonder.fr/hotels/maisons-de-lile-de-re",
    type: "updated_page",
    title: "Les maisons discrètes de l’île de Ré",
    publishedAt: "2026-11-27T18:30:00.000Z",
    theme: "stays",
    language: "fr",
    summary: "The stay guide adds a pair of family-run addresses and a new spring opening date.",
    occurredAt: "2026-11-28T00:56:00.000Z",
    isSample: true,
  },
  {
    id: "sample-event-3",
    sourceId: "sample-traveler-es",
    sourceName: "Condé Nast Traveler España",
    pageUrl: "https://www.traveler.es/articulos/termalismo-interior-espana",
    type: "new_page",
    title: "El nuevo mapa termal del interior de España",
    publishedAt: "2026-11-27T14:00:00.000Z",
    theme: "wellness",
    language: "es",
    summary: "A first-time editorial guide connects five inland thermal towns by rail.",
    occurredAt: "2026-11-27T14:04:00.000Z",
    isSample: true,
  },
  {
    id: "sample-event-4",
    sourceId: "sample-fugas",
    sourceName: "Fugas · Público",
    pageUrl: "https://www.publico.pt/fugas/artigo/mesa-lenta-alentejo",
    type: "updated_page",
    title: "Uma mesa lenta no Alentejo",
    publishedAt: "2026-11-26T10:15:00.000Z",
    theme: "gastronomy",
    language: "pt",
    summary: "The restaurant list now includes a new harvest-season menu and local producer notes.",
    occurredAt: "2026-11-27T22:18:00.000Z",
    isSample: true,
  },
  {
    id: "sample-event-5",
    sourceId: "sample-national-geographic-es",
    sourceName: "Viajes National Geographic",
    pageUrl: "https://viajes.nationalgeographic.com.es/lifestyle/compras-artesanas-portugal",
    type: "new_page",
    title: "Artesanía portuguesa para llevar sin prisa",
    publishedAt: "2026-11-25T09:10:00.000Z",
    theme: "shopping",
    language: "es",
    summary: "A new makers’ route gives three small ceramic studios their first dedicated feature.",
    occurredAt: "2026-11-25T09:15:00.000Z",
    isSample: true,
  },
  {
    id: "sample-event-6",
    sourceId: "sample-geo-saison",
    sourceName: "GEO Saison",
    pageUrl: "https://www.geo.de/reisen/reiseziele/schwarzwald-wellness-winter",
    type: "new_page",
    title: "Winterruhe im Schwarzwald: drei neue Rückzugsorte",
    publishedAt: "2026-11-23T07:45:00.000Z",
    theme: "wellness",
    language: "de",
    summary: "A seasonal spa guide introduces two small design-led hotels and a forest bathing route.",
    occurredAt: "2026-11-23T07:50:00.000Z",
    isSample: true,
  },
];

export const SAMPLE_CANDIDATES: ScoutCandidate[] = [
  {
    id: "sample-candidate-1",
    name: "The Travel Almanac",
    url: "https://www.thetravelalmanac.com",
    language: "en",
    region: "Europe",
    category: "stays",
    description: "Independent print and digital journal for thoughtful journeys.",
    rationale: "An editorial voice with a strong design-led hotel lens.",
    discoveredAt: "2026-11-28T02:00:00.000Z",
    status: "new",
    isSample: true,
  },
  {
    id: "sample-candidate-2",
    name: "Les Hardis",
    url: "https://www.leshardis.com",
    language: "fr",
    region: "France",
    category: "gastronomy",
    description: "French travel and art de vivre journal with a food-first eye.",
    rationale: "Emerging overlap between regional tables, craft and slower stays.",
    discoveredAt: "2026-11-27T20:00:00.000Z",
    status: "new",
    isSample: true,
  },
  {
    id: "sample-candidate-3",
    name: "Traveler Made",
    url: "https://www.travelermade.com",
    language: "es",
    region: "Spain",
    category: "destinations",
    description: "Curated independent destination stories from Iberia.",
    rationale: "A regional perspective on small places outside peak-season routes.",
    discoveredAt: "2026-11-27T17:00:00.000Z",
    status: "new",
    isSample: true,
  },
  {
    id: "sample-candidate-4",
    name: "Cereal City Guides",
    url: "https://www.cerealmag.com",
    language: "en",
    region: "Global",
    category: "shopping",
    description: "A considered city guide and visual journal of places and makers.",
    rationale: "New city editions can reveal independent retail and maker coverage.",
    discoveredAt: "2026-11-27T12:00:00.000Z",
    status: "new",
    isSample: true,
  },
];

export const COVERAGE_PUBLICATIONS = [
  "AFAR",
  "Condé Nast",
  "Monocle",
  "YONDER",
  "GEO Saison",
] as const;

export const COVERAGE_MATRIX: { topic: Topic; values: number[]; gap: string }[] = [
  { topic: "destinations", values: [5, 5, 4, 3, 5], gap: "Local routes" },
  { topic: "stays", values: [3, 5, 4, 5, 3], gap: "Family-run stays" },
  { topic: "gastronomy", values: [4, 4, 5, 3, 4], gap: "Producer stories" },
  { topic: "wellness", values: [2, 3, 3, 2, 5], gap: "Everyday rituals" },
  { topic: "shopping", values: [1, 2, 4, 2, 1], gap: "Independent makers" },
];

export const SEASONAL_WINDOWS = [
  { month: "Dec", topic: "Winter sun", signal: "New" },
  { month: "Jan", topic: "Rest & renewal", signal: "Updated" },
  { month: "Feb", topic: "Spring escapes", signal: "Early" },
  { month: "Mar", topic: "Long weekends", signal: "Early" },
  { month: "Apr", topic: "Island season", signal: "Quiet" },
  { month: "May", topic: "Summer stays", signal: "Quiet" },
];

export const BRAND_SIGNALS = [
  { name: "Six Senses", mentions: 8, type: "stays" as const, places: "Comporta · Ibiza" },
  { name: "Belmond", mentions: 6, type: "stays" as const, places: "Douro · Venice" },
  { name: "Aman", mentions: 4, type: "wellness" as const, places: "Alentejo · Greece" },
];

export function nextScheduledAt(anchor: Date, cadenceDays: CadenceDays): Date {
  const next = new Date(anchor.getTime());
  next.setUTCDate(next.getUTCDate() + cadenceDays);
  return next;
}

export function classifyPageChange(previousHash: string | null, currentHash: string): ScanEvent["type"] | null {
  if (previousHash === null) return "new_page";
  return previousHash === currentHash ? null : "updated_page";
}

export function isSupportedLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

export function isCadenceDays(value: number): value is CadenceDays {
  return CADENCE_DAYS.some((days) => days === value);
}