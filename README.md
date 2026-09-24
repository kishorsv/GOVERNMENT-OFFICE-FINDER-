# CivicFind 🏛️

 Find the Right Government Service. Find the Right Office.

**CivicFind** is an independent, India-focused civic-information platform that helps citizens discover government services, identify the right department and office, understand required documents, and reach official government sources — powered by intelligent search, an interactive map, and a grounded AI assistant.

 ⚠️ **CivicFind is NOT an official government website.** It is an independent civic-information platform. It never impersonates the Government of India or any state government, never invents government information, and always links to official sources. Every record shows its verification status, source and last-verified date.

 ### 🚀 Live Demo

[**AI Freelancer Marketplace — Live Demo**](https://ai-freelancer-marketplace-s7i8.vercel.app/)


Explore the live project:
https://ai-freelancer-marketplace-s7i8.vercel.app/

---

## ✨ What's inside

### Product features
- **Service-first search** — natural-language intent detection ("I need an income certificate", "RTO near me") → service → department → office matching → ranked results.
- **Office directory + interactive map** — Leaflet + OpenStreetMap, category markers, simple clustering, selection fly-to, distance sorting, radius filtering, map/list toggle, mobile bottom sheet.
- **Government services directory** — 31 services across 14 categories, each with documents, process stepper, online/offline availability, relevant offices and official source.
- **Office profiles** — verification badge, location map, contact (only when published), working hours, services, accessibility, directions, and *Report Incorrect Information*.
- **Where Should I Go?** — describe a problem; get the recommended service, department, likely office type and nearby offices.
- **Civic AI** — RAG-style assistant grounded in the knowledge base: intent classification → query rewriting → verified retrieval → sourced response. Never invents offices, numbers or application status.
- **Verification system** — Verified / Needs Review / Unverified on every record, with source, organisation, URL and last-verified date.
- **Government updates** — sourced feed with categories and last-verified dates.
- **Emergency helplines** — national numbers (112, 100, 101, 102/108, 1077, 181, 14567, 1950) from authoritative sources.
- **My CivicFind** — optional account: saved offices/services, recent searches. Passwords hashed with scrypt; no sensitive data collected.
- **Admin console** — metrics, data-quality score, office verification/archive, service→office connections, report review, audit logs, source registry.
- **Multilingual** — English, हिन्दी (Hindi), ಕನ್ನಡ (Kannada) with an i18n architecture ready for more languages.
- **Accessibility** — keyboard navigation, ARIA, high contrast, large text, reduced motion (system + manual), simple language, voice search, list alternatives to the map.
- **Premium motion** — scroll reveals, staggered cards, animated counters, typing indicator, marker pulses, hover micro-interactions — all respecting `prefers-reduced-motion`.

### Tech stack
| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + custom design system (deep navy / government blue / trust green) |
| Motion | Framer Motion |
| Maps | Leaflet + OpenStreetMap (no API key) |
| Data (demo) | Typed seed datasets (`/data`) + runtime JSON store (`/data/store`, gitignored) |
| Data (prod) | PostgreSQL + PostGIS — see [`schema.sql`](./schema.sql) |
| Auth | scrypt password hashing + signed httpOnly session cookie, role-based admin checks |
| AI | Local RAG-style retrieval over the knowledge base (no API key required), with an optional OpenAI-compatible LLM rephrasing layer |

## 🚀 Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run typecheck`.

### Demo accounts
| Role | Email | Password |
| --- | --- | --- |
| Citizen | `citizen@demo.civicfind.in` | `civicfind123` |
| Admin | `admin@civicfind.in` | `civicfind123` |

Accounts are seeded on first login; sessions last 30 days. Set `CIVICFIND_SESSION_SECRET` in production.

## 🗺️ Page map

```
/                    Home (hero, search, popular services, map preview, categories,
                     how-it-works, AI, where-should-I-go, updates, emergency, trust, FAQ)
/offices             Find offices — search + filters + map + list
/map                 Interactive map (same experience)
/offices/[slug]      Office profile
/services            Services directory (filter by category)
/services/[slug]     Service detail (documents, process, offices, source)
/departments         Department directory
/departments/[slug]  Department detail
/updates             Government updates feed
/emergency           Emergency helplines
/where-should-i-go   Query → recommendation engine
/ai                  Civic AI assistant
/dashboard           My CivicFind (auth + saved items + recent searches)
/admin               Admin console (metrics, offices, services, departments,
                     sources, reports, audit) + /admin/offices/new
/about · /privacy · /terms · /accessibility
```

SEO: per-route metadata, Open Graph, JSON-LD (`GovernmentService` / `GovernmentOffice`), `sitemap.xml`, `robots.txt`.

## 🔌 API routes

| Route | Purpose |
| --- | --- |
| `GET /api/search` | Full search (offices, services, suggestions, intent) + analytics logging |
| `POST /api/ai/chat` | Grounded Civic AI response `{ q, lat?, lng? }` |
| `POST /api/reports` | Community correction reports |
| `POST /api/auth/login` · `logout` · `GET /api/auth/me` | Session auth (rate-limited login) |
| `GET/POST /api/me/saved` | Save/remove offices & services |
| `POST /api/me/history` | Record recent search |
| `POST /api/admin/office/[id]` | Verify / archive office (audit-logged) |
| `POST /api/admin/offices` | Create office (staged as unverified) |
| `POST /api/admin/reports/[id]` | Review report status (audit-logged) |

## 🗄️ Data model

Domain types live in [`data/types.ts`](./data/types.ts); the production
PostgreSQL/PostGIS schema is in [`schema.sql`](./schema.sql) (users, offices,
departments, services, office_services, locations, sources,
verification_records, reports, saved_offices, saved_services, search_history,
government_updates, admin_users, audit_logs).

The demo repository is a typed, gitignored JSON store (`lib/store.ts`) with an
fs-free shared cache (`lib/runtime-cache.ts`) so admin-created records flow into
server-side search without pulling Node APIs into client bundles.

## 🤖 How Civic AI stays honest

```
User → Intent classification → Query rewriting → Verified knowledge retrieval
     → Office/service database → Official source retrieval → Response → Sources
```

Every response is generated from retrieved records, shows its sources, and
carries the notice: *"Requirements and procedures can change. Please confirm the
latest information through the official source."* Civic AI never invents
offices, addresses, phone numbers, schemes or application status, and never
poses as a government officer.

### Optional LLM polish layer (`lib/llm.ts`)

The retrieval engine is always the **source of truth**. When an
OpenAI-compatible endpoint is configured, Civic AI additionally asks the model
to *rephrase* the retrieved context into natural language — it can never add
facts on its own:

```
Retrieval engine (grounded blocks) → LLM rephrase → validate every entity
     → resolve back to retrieved records → serve (provider: "llm")
```

- Every service id, office slug and source URL the model returns is validated
  against the retrieved set; anything unknown is dropped.
- Any failure — bad JSON, unknown block kind, upstream error, timeout — falls
  back to the retrieval output, so the citizen always gets a grounded answer.
- Set these environment variables to enable it (it is fully disabled otherwise):

| Variable | Default |
| --- | --- |
| `OPENAI_API_KEY` | — (unset = disabled) |
| `OPENAI_BASE_URL` | `https://api.openai.com/v1` |
| `OPENAI_MODEL` | `gpt-4o-mini` |
| `OPENAI_TIMEOUT_MS` | `20000` |

Any OpenAI-compatible `base_url` works (OpenAI, Azure, Groq, Ollama, local
vLLM…), as long as it serves `POST {base}/chat/completions`.

## 🛡️ Trust & data sourcing

- Records are designed to be imported/synced from authoritative sources: National Portal of India, data.gov.in, the Local Government Directory, state portals (e.g. Seva Sindhu), department websites.
- The **demo dataset is clearly labelled sample data** — most records ship as *unverified / needs review* to exercise the verification pipeline honestly.
- No Aadhaar, bank or other sensitive identifiers are ever requested or stored.
- Contact numbers for offices are **not** published unless verified; the UI says so and points to the official source.

## 📁 Project structure

```
app/            App Router pages + API routes
components/     Layout, home sections, cards, map, search, AI, admin, dashboard
data/           Types + curated seed datasets (services, offices, departments,
                sources, updates, knowledge base)
lib/            search ranking, geo (haversine), AI retrieval, i18n, auth,
                store, runtime cache, hooks, accessibility context
schema.sql      Production PostgreSQL/PostGIS schema
```

## Roadmap notes

- PostgreSQL + PostGIS repository implementation (schema included), full-text + trigram search
- More languages (Tamil, Telugu, Marathi, Bengali, Gujarati…), voice in more languages
- Official directory importers (LGD, data.gov.in) with licensing checks
- Office comparison, dashboard notifications, zero-result analytics dashboards
