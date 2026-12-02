# Roam Radar Digest

I need to build a monitor tool for a digital magazine about tourism, holidays, lifestyle, well being, destinations, and more. I use this https://www.firecrawl.dev/monitor and i need to check when competitors post new articles, or add completely new pages initially undetected from my app. Also I need to check for new sources coming in the market about tourism, holidays, shopping, etc.

Each source has its own scheduling: daily, every 3 days, weekly, or every two weeks (bi-weekly), with manual trigger on demand.

Multilanguage support:
The app must support 6 languages: English (en), French (fr), Spanish (es), Italian (it), Portuguese (pt), and German (de), with a live language switcher in the header.

Visual design, typography, and palette (following https://kindred-journeys-platform.lovable.app/):
- Typography:
  * Display / Headlines: Newsreader (editorial serif, elegant luxury magazine feel)
  * Interface / Body: Manrope (contemporary clean sans-serif)
  * Metadata, coordinates, intervals & tags: DM Mono
  * Editorial accent flourishes: WindSong (script)
- Color Palette:
  * Warm linen / parchment background: oklch(98.2% 0.008 82) (~#FBF9F5)
  * Foreground: deep espresso / charcoal oklch(23.5% 0.025 54) (~#2D2825)
  * Accent: terracotta rust oklch(57% 0.113 40) (~#C25E3E)
  * Border & muted surfaces: soft sand / stone oklch(83% 0.019 67) / oklch(93.8% 0.012 75)
  * Concierge dark panels: deep night slate oklch(20.5% 0.02 49)

Core functional requirements:
1. Source Registry & Scheduling:
   - Add and manage competitor digital magazines, independent travel journals, luxury lifestyle blogs, and regional guides.
   - Configurable per-source interval: Daily, Every 3 Days, Weekly, Every 2 Weeks.
   - Status indicators (Active, Scanning, Paused), last check time, next scheduled check, and on-demand "Scan Now" action.
2. Page Delta & New Page / Article Detector:
   - Track mapped URL sets and sitemaps to detect brand-new pages and fresh articles that were previously undetected.
   - Visual change log showing newly published dispatches, updated articles, diff summaries, and metadata (title, URL, publishing date, theme, language).
3. Market Scout / New Source Discovery:
   - Automated radar discovering emerging digital magazines, luxury travel blogs, holiday curators, and shopping/lifestyle sources across the 6 supported languages.
   - One-click source review and onboarding to move new entrants into the active monitoring pipeline.
4. Editorial Intelligence Suite:
   - Editorial White-Space Radar: Visual matrix comparing competitor coverage across Destinations, Stays, Gastronomy, Wellness, and Shopping to identify uncontested territory.
   - Counter-Story Pitch Assistant: Generates differentiated editorial angles and briefs tailored to a contemplative, curated travel publication voice.
   - Seasonal Horizon Tracker: Monitors when competitors start pitching seasonal holiday guides to stay ahead of editorial cycles.
   - Brand & Hospitality Intel: Tracks luxury hotel mentions, brand sponsors, and destination partnerships.
5. Provide a rich, polished editorial UI pre-populated with realistic European and global travel/lifestyle publications in all 6 languages, interactive scan executions, diff views, and filterable feeds.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://roam-radar-digest.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/113a9bc8-e8a9-4ea8-8283-fc9a092e497a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
