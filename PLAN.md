# Yashvi Group Investor Website: Plan

**Design read:** a corporate investor site for investors, lenders and partners. Clean, minimal, editorial language, story-led, built on real photography and a few strong numbers.
**Dials:** variance 6, motion 4, density 3 (airy, calm, restrained motion).

---

## 1. Stack (frontend only, smallest setup that works)

| Need | Choice | Why |
|---|---|---|
| Build | **Vite + React** (JS, no TypeScript) | Static site, no server, fast. Next.js is not needed because there's no backend or SSR. |
| Styling | **Tailwind v4** (Vite plugin) | No hand-written CSS system to maintain. |
| Motion | **Motion** (`motion/react`), `whileInView` reveals only | No GSAP. The scroll story uses simple reveals, not scroll-jacking. |
| Charts | **Plain SVG/CSS bars** in one `Bar.jsx` | Three simple bar charts don't need a chart library. |
| Icons | `@phosphor-icons/react` | One icon family. |
| Routing | **None at first.** One long story page with anchor nav | Add `react-router` only if each venture later needs its own URL. |
| Data | One `src/data.js` holding every number and string | Numbers live in one place, so a correction is a one-line edit. |
| Hosting | Vercel / Netlify static (`npm run build` → `dist/`) | Free, no ops. |

```
src/
  data.js          all content + numbers
  App.jsx          page = list of sections
  sections/        Hero, Founder, Journey, Venture, Financials, Ecosystem, Foundation, Closing
  ui/Bar.jsx       the one chart primitive
public/img/        optimised photos (webp)
```
That's about 10 files. Every venture uses the same `Venture` component driven by `data.js`, so we avoid writing 11 near-identical components.

---

## 2. Page story (one scroll, 10 chapters)

Each section uses a different layout family, with no 3-in-a-row zigzag.

1. **Hero:** full-bleed photo (Navratri crowd or Kratos facility), headline *"Building Businesses. Creating Value."*, one line of subtext, a single CTA: **Contact Investor Relations**.
2. **At a glance:** a large ₹53.8 B figure, with 5 supporting stats in a row: 11 verticals, 09 entities, 250+ people, since 2013, West Coast of India.
3. **Founder:** split layout, portrait on one side and a short story on the other (Ruchi Group → first coal shipment in Dec 2014 → diversified group).
4. **The Journey:** a horizontal timeline you can scroll sideways on mobile, with 12 milestones from Coal to Foundation.
5. **Ventures (the core):** 11 chapters grouped under the 7 ecosystem verbs from the profile: *Source / Build / Nourish / Work & Host / Experience / Connect / Impact*. Each chapter has a photo, a 2-line story, and 3 or 4 large stats. The layout rotates between full-bleed, split, and a stat-tile bento so it never feels templated.
   - Coal: sourcing map (Indonesia, South Africa, Russia, Australia → 14 Indian ports) plus a process strip
   - Industrial Salt: salt-works photo and capacity tiles
   - RMC & Infrastructure: project credentials and client logos
   - Dairy & Organic Foods: tagged **"In development"**, never presented as revenue
   - Kratos Lifestyle Club: photo bento from the Drive folder
   - Regus workspace: stats
   - **Commercial Real Estate:** portfolio stats chart (sq ft, properties, brands, value) plus Zudio and Burger King logos *(agency item)*
   - Holiday Inn Express: project snapshot
   - **Yashvi Entertainments:** "one umbrella" visual of production, artists, ticketing, brands and digital *(agency item)*
   - Yashvi Voice & News: two-column media numbers
6. **Financial Performance** *(agency items, which we build in code)*:
   - 3-year turnover growth: vertical bars ₹30.36 B → ₹39.25 B → ₹53.8x B, with year-on-year growth labels (+29%, +37%)
   - Business-wise contribution, FY26: horizontal bars, sorted largest first
   - Company-wise comparison: grouped bars across FY24, FY25 and FY26 *(needs data, see §5)*
7. **Ecosystem:** the 7-verb flow (Source → Build → … → Impact) as one clean diagram.
8. **Yashvi Foundation:** 5 pillars as image cards, plus impact numbers.
9. **Closing / Vision:** the vision line and the list of businesses.
10. **Contact / footer:** registered office, IR email, socials.

The header nav stays on one line: Group, Ventures, Financials, Foundation, Contact.

---

## 3. Visual system

- **Theme:** light, off-white background and near-black text, with dark mode through tokens.
- **Accent:** one colour taken from the Yashvi logo (in the Drive `LOGOS` folder). It's used for every chart and CTA.
- **Type:** Geist or Satoshi (sans). No serif. Large numbers use tabular figures.
- **Shape:** one corner radius across the site (12px), with pill buttons.
- **Motion:** sections fade up on reveal, numbers count up once, and hover states only. All of it is disabled under `prefers-reduced-motion`.
- **No em-dashes, no stock filler, no fake numbers.** Every figure comes from the profile.
- **Mood board:** if the agency supplies one, its palette and type override the accent and font above. Only the tokens in one CSS file change.

---

## 4. Assets

| Have (Drive) | Missing, needed before build |
|---|---|
| Kratos Club photos (~70, plus Restaurant and New Photos folders) | Founder portrait (high-res) |
| Yashvi Entertainments folder | Coal: port / vessel / stockyard photos |
| Yashvi Voice & News folder | Salt works and washery photos |
| Yashvi Foundation folder | RMC plants, Airport / Rio Crest site photos |
| LOGOS folder | Regus centre, Holiday Inn Express render, Gaurav Path properties |
| | Approval to use Regus, IHG, Zudio and Burger King logos |
| | Office address, phone, IR email, social links |

All photos will be converted to WebP at 2400px wide or less, with the hero preloaded.

---

## 5. Data issues to resolve before launch

1. **FY26 total:** "₹53.83 B" appears in the header and the table, but the company rows add up to **₹53.86 B**. We need one figure.
2. **RMC capacity:** the text says "135 m³/hr" and the stats say "578 m³/hr" for the same 7 plants. Which one is correct?
3. **Company-wise comparison:** we only have FY26 per company. We need FY24 and FY25 per company, or we drop that chart.
4. **Timeline years:** only 2013 and 2014 are dated. We need years for Salt, RMC, Kratos, Regus, Real Estate, Hotel, Entertainment and Media.
5. **Entities vs verticals:** "Global Logistics" and "Sunshine Industries" appear in financials but not in the portfolio. Should they be shown?
6. **Foundation:** "870+ lives impacted" reads as low next to "8,450+ healthcare initiatives" and "8,78,690+ meals". Please confirm.
7. **Kratos "20+ fitness equipment"** reads as weak for a 65,000 sq ft club. Should we drop it or correct it?

---

## 6. Build order

1. Scaffold Vite + React + Tailwind + Motion, and put the content into `data.js`.
2. Build the Hero, At a glance, Founder and Journey sections.
3. Build the `Venture` component and render all 11 ventures from data.
4. Build the Financials charts, Ecosystem, Foundation and Closing sections.
5. Do a mobile pass, a dark mode pass, and a reduced-motion pass. Check Lighthouse (LCP under 2.5s).
6. Deploy a preview link for review.

Skipped for now: CMS, i18n, separate venture pages, contact form backend. **Add them when** the content changes often or investors need deep-link pages.
