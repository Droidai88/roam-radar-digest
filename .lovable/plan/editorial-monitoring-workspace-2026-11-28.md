# Editorial monitoring workspace

## What to build

Replace the starter page at `/` with a polished editorial intelligence workspace for tourism, travel, lifestyle, wellbeing, and shopping publications. Use the requested Newsreader, Manrope, DM Mono, and WindSong typography with the linen, charcoal, terracotta, and stone palette.

### Workspace
- Build a compact editorial dashboard with a source registry, scan activity, new and updated page feed, and clear next-check timing.
- Let editors add and manage publications, choose daily, every-three-days, weekly, or every-two-weeks intervals, pause/resume sources, and run a scan immediately.
- Show first-time page discoveries and later article updates with title, URL, date, theme, language, and a readable change summary.
- Include a market scout for candidate publications, with review and one-click monitoring setup.
- Add a coverage matrix for Destinations, Stays, Gastronomy, Wellness, and Shopping, plus differentiated pitch briefs, seasonal signals, and hospitality/brand mentions.
- Seed a clearly identified editorial sample with real European and international publications across all six requested locales.
- Add a live English, French, Spanish, Italian, Portuguese, and German switcher, translating the full interface and states.

### Live services and data
- Use Lovable Cloud for private, durable source records, schedules, scan history, and editorial findings, protected for the selected account or editorial team.
- Link Firecrawl for server-side site mapping, page metadata, change detection, and multilingual source discovery. Keep the provider credential server-side.
- Run a low-frequency background sweep that scans only sources whose individual cadence is due; manual scans use the same flow.
- Use Lovable AI for differentiated pitch briefs, grounded in observed coverage gaps and the requested publication voice.
- If a service connection is not completed, preserve a useful sample state and make the unavailable live action clear rather than implying it ran.

## Technical approach

- Keep the requested experience on the index route and build the dashboard as a responsive, tabbed working tool.
- Use TanStack Start server functions for authenticated reads/writes and server-only Firecrawl/AI calls; use a protected scheduled callback for background scans.
- Store source cadence and next-due timestamps per source; one daily scheduler processes only due entries, avoiding a separate job for every interval.
- Keep source and scan data owner-scoped in Lovable Cloud, with explicit grants, RLS policies, and focused behavior tests.
- Use semantic design tokens in the global stylesheet, the existing shadcn controls, and route-specific metadata.

## Verification

- Verify source creation, interval changes, pause/resume, a manual scan, a recorded page delta, and a generated pitch in the UI.
- Check the six language choices, narrow viewport layout, browser/runtime errors, build diagnostics, and relevant tests.
- Report any live-service actions that remain unavailable because a connection or user choice is pending.