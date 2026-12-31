# PK AlgoDesk — Styling Bible & Design System

> **Source Reference Extraction:** Derived verbatim from the production HTML & CSS bundles of all four Mr. Chartist properties:
> - `https://mrchartist.com/` (Editorial Flagship — 11 stylesheets, ~495 KB CSS)
> - `https://ipodecode.mrchartist.com/` (IPO Decode Landing — 5 stylesheets, ~666 KB CSS)
> - `https://ipodecode.mrchartist.com/today` (IPO Decode Live Desk — 14 stylesheets, ~640 KB CSS)
> - `https://investology.mrchartist.com/` (Investology Research Desk — 15 stylesheets, ~633 KB CSS)
>
> **Brand Calibration:** Harmonized to the **PK AlgoDesk** logo mark ([new PK algodesk logo.png](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Website/new%20PK%20algodesk%20logo.png)) — specifically replacing Mr. Chartist's wine-plum (`#9B255C`) and Investology's bronze-gold (`#EBA40A`) accents with **PK Ember (`#E95A21`)**, which matches Mr. Chartist's own core legacy `--orange-500` (`#EE6125`, `hsl(17.9 85.5% 53.9%)`) to within **0.8° of hue**.
>
> **Note on Extraction Method:** Values below are extracted directly from the served production CSS files and prerendered HTML landmarks of all four URLs (live Chrome DevTools computed-style inspection was unavailable because remote debugging was not active in the local Chrome instance).

---

## 1. Visual DNA — Shared Design Language

All four sites belong to a single Apple-HIG-meets-financial-editorial aesthetic with **six signature pillars**:

1. **Dual-Voice Typography (`Geometric Sans` + `Italic Serif` Accent):** Tight-tracked neo-grotesque headlines punctuated by 1–3 words in *italic editorial serif* (e.g., *"Read the market *before* you trade it."*, *"Every IPO. *Decoded.*"*, *"Every trade, backed by *research.*"*).
2. **Tabular Financial Precision:** `font-variant-numeric: tabular-nums lining-nums` globally on figures, tables, countdowns, and P&L streams, plus slightly lighter display weight (`350–400` in IPO Decode KPI figures, `600–700` in Investology).
3. **Hairline Rims Over Heavy Borders:** Surfaces are separated using `inset 0 0 0 1px` (or `0.5px` on `>=2dppx` Retina displays) translucent hairline rims plus a subtle top inner specular highlight (`inset 0 1px 0 rgba(255,255,255,0.06–0.18)`), **never** chunky `2px` solid box borders or muddy gray drop shadows.
4. **Concentric Rounded Geometry:** Pills (`999px` / `9999px`) for navigation bars, CTAs, status badges, and segmented controls; generous nested card radii (`24px` outer → `16px` compact → `12px` inner → `8px` field/tag).
5. **Liquid Glass Chrome:** Sticky topbars, floating mobile docks, sheets, and primary pill frames use multi-layer frosted glass (`backdrop-filter: blur(10px–40px) saturate(170%–200%)`), directional specular rim gradients, and subtle inner sheen.
6. **Tactile Micro-Craft & Calm Restraint:** Purposeful physical metaphors — perforated **Ticket** cards (`TicketWall` with radial corner notches and dashed tear lines), mechanical 3D **FlipClock** countdown tiles, spinning conic-gradient **GlowButton** rims, and calm spring physics (`cubic-bezier(.32, 1.28, .44, 1)` & CSS `linear()` springs).

---

## 2. Source-by-Source Extracted Audit

### 2.1 `mrchartist.com` — Flagship Editorial Brand

| Dimension | Extracted Value |
|---|---|
| **Meta / Theme** | `color-scheme: dark light`; dark `theme-color: #000000`; light `theme-color: #FFFFFF` |
| **Fonts (`@font-face`)** | `Chartist Sans` (600, display), `Chartist Sans Flex` (300–600 var, `size-adjust: 107%`), `Chartist Serif` (400 regular & italic), plus Indic Noto/Mukta/Tiro fallbacks |
| **Active Light Palette** | `--paper: #FFFFFF`, `--paper-2: #F8F8FA`, `--paper-3: #F0F0F4`, `--fg: #1C161A`, `--fg-2: #5A5258`, `--hair-soft: #F0F0F3`, `--hair: #E4E4E9`, `--hair-control: #C8C7CE` |
| **Active Dark Palette** | `--paper: #070506`, `--paper-2: #151113`, `--paper-3: #292527`, `--fg: #F9F8F8`, `--fg-2: #C1BCBE`, `--hair-soft: #272325`, `--hair: #353133`, `--hair-control: #5E5559` |
| **Brand Accent (Wine)** | Light: `--wine: #9B255C`, `--wine-fill: #B4336D`, `--wine-fill-2: #8E2156`, `--wine-tint: #FDE8F1`, `--wine-em: #FFC9DE`. Dark: `--wine: #FF97C2`, `--wine-em: #FFD3E4`, `--wine-tint: #46142F` |
| **Legacy Core Palette** | `--void-0: #030405`, `--void-1: #06080A`, `--void-2: #0B0E11`, `--void-3: #11151A`, `--void-4: #1A1F26`; `--paper-0: #FEFEFE`, `--paper-1: #F4F5F0`, `--paper-2: #F2F1EA`, `--paper-3: #EBEAE1`, `--paper-4: #DEDCD1`; **`--orange-500: #EE6125`**, `--orange-300: #F6A06A`, `--orange-700: #B8420F` |
| **Market Semantics** | Light: `--up: #00704F`, `--up-fill: #009A73`, `--up-wash: #DDF7EC`, `--dn: #C52A16`, `--dn-fill: #EC4F2B`, `--dn-wash: #FFE8E1`. Dark: `--up: #5CE8BC`, `--up-fill: #2EDBA4`, `--up-wash: #0D4237`, `--dn: #FF957C`, `--dn-fill: #FF6440`, `--dn-wash: #4C1D1C` |
| **Corner Ambient Glow** | `--light: 166 38 97` (`--light-a: .15`) radial multi-stop falloff (`--lit`) anchored at `88%` X |
| **Sub-Product Tints** | Blue `#0068A7` / `#70BBFC`, Orange `#9F5000` / `#FEA668`, Lime `#637100` / `#B6C963`, Magenta `#9A3289` / `#E496D3`, Teal `#007270` / `#38CCC8` |
| **Container & Layout** | `--page-w: clamp(1520px, 84vw, 2200px)`, `--page-edge: max(40px, calc((100vw - 1520px)/2))` (24px tablet, 16px mobile), `--container-prose: 820px` |
| **Page Anatomy** | `mc-nav-bar` (floating capsule nav) → `mc-m-dock` (mobile bottom dock) → `hh` Hero (`1 Learn → 5 Review` desk stepper) → `wh-sec` Product & Learn Panels (`tone-glow`) → `wh-books` Two-book showcase → Pricing transparency band → `wh-asked` FAQ accordion → CTA closer → `mc-ft-shell` 4-column footer + compliance section |

---

### 2.2 `ipodecode.mrchartist.com` — IPO Product Landing

| Dimension | Extracted Value |
|---|---|
| **Meta / Theme** | `<html class="theme-ipo ld-canvas">`, `theme-color: #0B090C` (dark plum-black), `color-scheme: dark light` |
| **Fonts (`@font-face`)** | `Chartist Sans` (600), `Chartist Sans Flex` (300–600 var), `Chartist Serif` (400 italic), **`Chartist Mono` (500)** |
| **Dark Surface Ramp** | `--matte-a: #0C090C`, `--background: #0F090F`, `--tkt-paper-stub: #160E16`, `--tkt-paper: #1E151E`, `--muted: #201C21`, `--surface: #231A23`, `--popover: #312531`, `--slab: #392837` |
| **Brand Accent (Theme)** | Light: `--theme: #9D255D` (`332 62% 38%`). Dark: `--theme: #E76FA3` (`334 71% 67%`), `--theme-fill: #AB2B67`, `--theme-fill-hover: #C03073`, `--menu-wine: linear-gradient(155deg, #a5276a, #621845)` |
| **iOS Semantic Hues (Dark)** | Blue `#4795F5` (ink `#67A9F9`), Green `#50B863` (ink `#64C774`), Red `#E46257` (ink `#ED756B`), Orange `#E88811` (ink `#F9A939`), Yellow `#FBC037`, Teal `#40B7C9` (ink `#74D0DC`), Indigo `#8984EB`, Purple `#A87BEF` (ink `#B993F6`), Pink `#E35995`, Gray `#8B8B92` |
| **Prism Gradient (GlowButton)** | `--prism-1: #74B3FB`, `--prism-2: #FC7EA4`, `--prism-3: #FFD666`, `--prism-4: #C393FB` (spinning `conic-gradient` 5.5s loop) |
| **Liquid Glass (`--lq-*`)** | Dark: `--lq-fill: #2a1d2975`, `--lq-fill-bar: #191019bd`, `--lq-frost: blur(7px) saturate(170%) brightness(.92)`, `--lq-frost-bar: blur(10px) saturate(170%) brightness(.9)`, `--lq-frost-panel: blur(22px) saturate(180%)`, `--lq-frost-sheet: blur(28px) saturate(180%)` |
| **Dark Optical Correction** | `--fw-body: 380; --fw-lead: 380; --optic-track: .004em;` (slightly thinner body weight + wider tracking on dark grounds to stop white halation!) |
| **Page Anatomy** | `ld-nav` sticky glass navbar → `ld-hero--board` split hero with live board preview & `GlowButton` CTAs → `hb-panel` Trending searches → `ld-live` tape strip → Open & upcoming IPOs → Closed & listed → FAQ → Daily digests → 3-column footer |

---

### 2.3 `ipodecode.mrchartist.com/today` — Live Operational Desk

Shares all core tokens from `ipodecode.mrchartist.com`, adding tactile desk components:

| Component | Exact Extracted Mechanics |
|---|---|
| **`TicketWall` (Perforated Card)** | Two-part body + stub (`--tkt-paper: #1E151E`, `--tkt-paper-stub: #160E16`). Side cutouts built with dual `radial-gradient` masks (`--tkt-notch: 10px` desktop, `7px` mobile), dotted perforation (`--tkt-perf-dot: 1.6px`, `--tkt-perf-pitch: 10px`), scallop/serrated edge masks, `--tkt-rim: #f3cee824` hairline, `--tkt-shadow: 0 1px 0 var(--slab)` bottom slab edge. |
| **`FlipClock` (3D Countdown)** | Sizes: `sm: 48px`, `md: 64px`, `lg: 84px`. Tile ratio `1.68em × 1.44em`, `border-radius: .17em`, `perspective: 4.5em`. Split hinge line `max(1px, .028em)`, top sheen `#ffffff0f`, bottom shade `#0000001a`, 3D `fc-fall` animation (`0.64s`, bounces to `-168deg` at `89%` before resting at `-180deg`). |
| **Stage & Category Pills** | `[data-stage=open]` → `--theme` (`#E76FA3`), `soon` → `--ios-blue` (`#4795F5`), `close` → `--ios-orange` (`#E88811`), `allot` → `--ios-purple` (`#A87BEF`), `list` → `--ios-teal` (`#40B7C9`). Categories: Retail (Blue), NII (Orange), QIB (Purple). |
| **`board-tag` Pill** | `border-radius: 999px; padding: 2px 7px; font: 600 12px/1.2 var(--font-body);` tinted background `hsl(var(--seg) / 0.14–0.15)` + `color-mix(in srgb, hsl(var(--seg-ink)) 74%, hsl(var(--foreground)))` text. |
| **Live Pulse Ring (`tk-beat`)** | `box-shadow: 0 0 0 0 color-mix(in srgb, var(--tkt-c) 55%, transparent)` expanding to `0 0 0 7px transparent`. |

---

### 2.4 `investology.mrchartist.com` — Institutional Research Desk

| Dimension | Extracted Value |
|---|---|
| **Meta / Theme** | Default light-first `theme-color: #FBFBFA`, full `.dark` mode (`#050506`) |
| **Fonts (`@font-face`)** | `Inter` (400–700 var + dedicated `₹` `U+20B9` subset!), `Plus Jakarta Sans` (600–700 var), `SF Pro Display / Text` system lead, **`Instrument Serif` (400 italic)** |
| **Light Surface Ramp** | `--ds-canvas: #FBFBFA`, `--ds-surface: #FFFFFF`, `--ds-surface-2: #F3F3F1`, `--ds-raised: #FFFFFF`, `--ds-line: #E4E4E1`, `--ds-line-strong: #85858C`, `--ds-fg: #0E0E10`, `--ds-fg-2: #47474C`, `--ds-fg-3: #66666C` |
| **Dark Surface Ramp** | `--ds-canvas: #050506`, `--ds-surface: #0F0F11`, `--ds-surface-2: #19191C`, `--ds-raised: #242428`, `--ds-line: #26262A`, `--ds-line-strong: #7E7E86`, `--ds-fg: #F6F6F7`, `--ds-fg-2: #BEBEC4`, `--ds-fg-3: #98989F` |
| **Brand Accent (Bronze Gold)** | Light: `--ds-accent: #EBA40A`, `--ds-accent-fg: #864D04`. Dark: `--ds-accent: #F6BC28`, `--ds-accent-fg: #F8CB4F`, `--ds-on-accent: #1E1205`, `--ds-accent-soft: #2D2211` |
| **Market & Trade-Level Lines** | Light: `--ds-pos: #1A6D2F`, `--ds-pos-fill: #1F9D45`, `--ds-neg: #C8102E`, `--ds-neg-fill: #FF3B30`, `--ds-live: #0040DD`. Dark: `--ds-pos: #64C775`, `--ds-neg: #EE7C72`, `--ds-neg-fill: #FF382E`, `--ds-live: #409CFF`. Chart lines: `--line-entry: hsl(214 88% 51%)`, `--line-target: hsl(146 80% 35%)`, `--line-stop: hsl(3 74% 54%)` (dark brightened) |
| **Apple HIG Type Scale** | Caption `13px/18px`, Subheadline `15px/20px`, Body `17px/22px`, Title-2 `22px/28px`, Title-1 `28px/34px`, Large Title `34px/41px`, Display `56px/60px` |
| **Radii & Controls** | Tag `8px`, Control `12px`, Inset `16px`, Card `20px–24px`, Sheet `28px`, Pill `9999px`; Touch targets: `44px` standard, `50px` lg, `56px` xl |
| **Nav & Layout** | `--nav-h: 56px` mobile / `60px` desktop; `--site-w: 1104px` (scales fluidly to `1800px`+ on ultrawide); `--gutter: 24px` → `32px` → `40px` → `48px` → `64px` |
| **Page Anatomy** | Sticky translucent `navbar` → Centered `home-hero` (fanned call cards) → 6-step trade lifecycle beat (`Publish → Filled → T1 → Trail SL → T2 → Report`) → Live desk showcase → Pricing / MemberPass → Grouped FAQ → Founder credential card → **Always-dark** `site-footer sf dark` with regulatory block |

---

## 3. PK AlgoDesk Brand Identity & Logo Integration

### 3.1 Exact Colors Sampled from Your Logo

Source inspected: uploaded monogram (`2000×2000` JPG) and [new PK algodesk logo.png](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Website/new%20PK%20algodesk%20logo.png) (`2048×2048` RGBA).

| Role | Token | HEX | HSL | RGB | Usage |
|---|---|---|---|---|---|
| **Canvas Charcoal** | `--pk-bg-logo` | `#161616` | `0° 0% 8.6%` | `22, 22, 22` | Logo tile ground, hero backdrop, dark card framing |
| **Blueprint Grid Line** | `--pk-grid-line` | `#262B31` | `212.7° 12.6% 17.1%` | `38, 43, 49` | Signature background graph-paper lines (cool slate tint!) |
| **PK Ember (Core Accent)** | `--ember-500` | `#E95A21` | `17.1° 82.0% 52.2%` | `233, 90, 33` | The upward diagonal stroke of `K` — primary brand accent |
| **Monogram White** | `--pk-white` | `#FEFEFE` | `0° 0% 99.6%` | `254, 254, 254` | High-contrast `P`, lower `K`, primary dark-mode ink |

> **Why this works seamlessly with Mr. Chartist's system:**
> Your logo's **#E95A21 Ember Orange** is essentially identical to Mr. Chartist's foundational `--orange-500` (**#EE6125**, Δ Hue = `0.8°`). And your logo's **cool slate grid (`#262B31`)** pairs naturally with the cool-neutral void surfaces of Mr. Chartist's legacy `--void-*` and Investology's `--ds-*` dark scale!

### 3.2 Logo Usage Rules

- **Mark Anatomy:** Geometric `PK` monogram where the diagonal upper arm of `K` is sliced diagonally and rendered in `#E95A21` — evoking an **upward breakout / trendline vector** inside a 12×12 architectural coordinate grid (grid line pitch = `8.333%` of canvas width).
- **Favicon & Nav Badge:** Display inside a `36px–40px` rounded-square (`border-radius: 10px`) or `50%` circle container using `#161616` background and a crisp `1px` `rgba(255,255,255,0.12)` inset rim (never stretch or distort the aspect ratio).
- **Lockup Pairing:**
  - Mark: `36px × 36px` (`border-radius: 10px`)
  - Title: `PK Algodesk` (`Inter` / `Plus Jakarta Sans`, `600`, `18px`, tracking `-0.025em`)
  - Subtitle (optional in header/footer): `Quant Systems & Portfolio Engineering` (`11.5px`, `--fg-3`)
- **Clear Space:** Minimum padding equal to **25% of logo width** (3 grid squares visually) around the bare `PK` glyphs when placed without its tile background.
- **On Light Backgrounds:** Always keep the dark rounded-square `#161616` logo tile intact (do **not** invert the orange slash or put white glyphs on light paper).
- **Never:** Recolor the ember slash to green/red/purple, add outer neon drop-shadows to the mark, or place busy charts directly behind the bare `PK` letters.

### 3.3 Signature Background Motif: The Quant Coordinate Grid

Borrow the exact **12-column subtle graph-paper grid** from your logo for hero sections, feature bands, and dark footers — faded smoothly at the edges with a radial mask so it feels architectural, never noisy:

```css
.pk-grid-bg {
  background-color: var(--bg);
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 64px 64px; /* ~8.33% proportional rhythm on 768px containers */
}

/* Optional subtle vignette mask for heroes */
.pk-grid-fade::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%);
}
```

---

## 4. Complete Color System (Dark-First + Light Mode)

**Default Theme:** **Dark Mode** (honors the PK AlgoDesk logo `#161616`, `ipodecode.mrchartist.com` `#0B090C/#0F090F`, and institutional trading-desk energy).
**Secondary Theme:** **Light Mode** (clean editorial ivory `#FBFBFA` inspired by `investology.mrchartist.com` & `mrchartist.com` for long-form lecture reading — toggled cleanly via `.light` on `<html>`).

### 4.1 PK Ember Brand Ramp

| Token | HEX | HSL | Primary Usage |
|---|---|---|---|
| `--ember-100` | `#FCE7DE` | `17 85% 93%` | Light-mode pill/callout wash |
| `--ember-200` | `#F9C0AA` | `17 86% 82%` | Light-mode border tint |
| `--ember-300` | `#F59366` | `19 88% 68%` | Dark-mode italic serif accent text, hover links |
| `--ember-400` | `#F0723D` | `18 86% 59%` | Dark-mode hover fill, focus ring highlight |
| **`--ember-500`** | **`#E95A21`** | **`17.1 82% 52.2%`** | **Exact logo core — primary buttons, active indicators, brand accent** |
| `--ember-600` | `#D84B13` | `17 84% 46%` | Pressed button state, high-contrast solid fill |
| `--ember-700` | `#B43A0E` | `16 86% 38%` | Light-mode accessible text/link color on white (AA+) |
| `--ember-800` | `#7A260B` | `15 84% 26%` | Deep border / dark-mode ambient glow stop |
| `--ember-900` | `#3F1509` | `14 76% 14%` | Dark-mode tinted chip / alert wash |

### 4.2 Surfaces, Text & Hairlines

| Role | Token | Dark Mode (Default) | Light Mode (`.light`) |
|---|---|---|---|
| Deepest backdrop | `--bg-void` | `#09090B` (`240 10% 3.9%`) | `#F3F3F1` (`60 7.7% 94.9%`) |
| Page canvas | `--bg` | `#0E0E10` (`240 7% 5.9%`) | `#FBFBFA` (`60 11.1% 98.2%`) |
| Logo-matched section ground | `--bg-grid` | `#161616` (`0 0% 8.6%`) | `#F4F5F0` (`72 20% 95.1%`) |
| Card surface | `--surface` | `#141417` (`240 7% 8.4%`) | `#FFFFFF` (`0 0% 100%`) |
| Nested / inset surface | `--surface-2` | `#1C1C20` (`240 7% 11.8%`) | `#F5F5F8` (`240 20% 96.7%`) |
| Elevated popover / modal | `--raised` | `#242429` (`240 6% 15.1%`) | `#FFFFFF` (`0 0% 100%`) |
| Ticket stub surface | `--ticket-stub` | `#101013` (`240 8% 6.9%`) | `#F7F4F2` (`24 22% 95.9%`) |
| Primary text | `--fg` | `#F6F6F7` (`240 6% 96.7%`) | `#0E0E10` (`240 7% 5.9%`) |
| Secondary body text | `--fg-2` | `#BEBEC4` (`240 5% 75.7%`) | `#47474C` (`240 3.4% 28.8%`) |
| Muted / metadata text | `--fg-3` | `#8F8F98` (`240 4% 58%`) | `#66666C` (`240 2.9% 41.2%`) |
| Subtle hairline | `--hair-soft` | `rgba(255, 255, 255, 0.07)` | `rgba(14, 14, 16, 0.07)` |
| Default card hairline | `--hair` | `rgba(255, 255, 255, 0.11)` | `rgba(14, 14, 16, 0.10)` |
| Control / strong border | `--hair-strong` | `rgba(255, 255, 255, 0.22)` | `rgba(14, 14, 16, 0.20)` |
| Blueprint grid line | `--grid-line` | `rgba(38, 43, 49, 0.58)` (from `#262B31`) | `rgba(14, 14, 16, 0.055)` |
| Card bottom slab rim | `--slab` | `#2A2B31` | `#E1E1E6` |

### 4.3 Semantic Trading, Telemetry & Horizon Colors

Direct blend of Mr. Chartist (`--up/--dn`), IPO Decode (`--ios-*`), and Investology (`--ds-*`, `--line-*`):

| Semantic Role | Dark Text / Ink | Dark Fill / Dot | Dark Soft Wash | Light Text / Ink | Light Soft Wash |
|---|---|---|---|---|---|
| **Profit / Win / Bullish** (`--up`) | `#5CE8BC` | `#22C58B` | `rgba(34, 197, 139, 0.14)` | `#00704F` | `#DDF7EC` |
| **Loss / Drawdown / Bearish** (`--dn`) | `#FF957C` | `#EC4F2B` | `rgba(236, 79, 43, 0.15)` | `#C52A16` | `#FFE8E1` |
| **Live / Entry / Info** (`--info`) | `#67A9F9` | `#4795F5` | `rgba(71, 149, 245, 0.14)` | `#0E58B9` | `#E8F2FE` |
| **Warning / Volatility / Close** (`--warn`) | `#F9B948` | `#E88811` | `rgba(232, 136, 17, 0.15)` | `#934306` | `#FEF1DD` |
| **Allot / Greeks / System** (`--violet`) | `#B993F6` | `#A87BEF` | `rgba(168, 123, 239, 0.14)` | `#6A3BB0` | `#F1EBFC` |
| **Listing / Execution / Tunnel** (`--teal`) | `#74D0DC` | `#40B7C9` | `rgba(64, 183, 201, 0.14)` | `#0D6073` | `#E2F6F8` |
| **Flat / Neutral** (`--neutral`) | `#98989F` | `#52525B` | `rgba(255, 255, 255, 0.07)` | `#5A5A62` | `#F1F1F4` |

**PK AlgoDesk Horizon / Desk Tag Mapping** (mirrors IPO Decode's stage pills):
- `W0` (Weekly Current) → **PK Ember** (`--ember-500` / `--ember-300`)
- `W1–W3` (Rolling Weeklies) → **Blue** (`--info`)
- `M1–M2` (Monthlies) → **Violet** (`--violet`)
- `Hedge / Convexity` → **Teal** (`--teal`)
- `Latency < 150ms` → **Profit Green** (`--up`)

### 4.4 Chart & Trade-Level Lines (Chart.js / Equity Curve)

- **Equity Curve Line:** `#E95A21` (PK Ember) with gradient area fill from `rgba(233, 90, 33, 0.24)` → `rgba(233, 90, 33, 0.0)`
- **Benchmark / Positive Regime:** `#5CE8BC` (dark) / `#00704F` (light)
- **Entry Line:** `hsl(211 100% 62%)` (dark) / `hsl(214 88% 51%)` (light)
- **Target Line:** `hsl(146 66% 52%)` (dark) / `hsl(146 80% 35%)` (light)
- **Stop / Max DD Line:** `hsl(3 100% 66%)` (dark) / `hsl(3 74% 54%)` (light)
- **Chart Gridlines:** `rgba(255, 255, 255, 0.06)` (dark) / `rgba(14, 14, 16, 0.06)` (light)

---

## 5. Typography System

Since `Chartist Sans`, `Chartist Sans Flex`, `Chartist Serif`, and `Chartist Mono` are proprietary self-hosted webfonts on `mrchartist.com`, PK AlgoDesk uses the exact **open-source Google Fonts equivalents** (including `Investology`'s actual shipped fonts: `Inter` and `Instrument Serif`!).

### 5.1 Font Stack

```html
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300..700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
```

| Role | Token | Stack | Reference Equivalent |
|---|---|---|---|
| **Display / Headings** | `--font-display` | `"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif` | `Chartist Sans` / `SF Pro Display` |
| **Body / UI** | `--font-body` | `"Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif` | `Chartist Sans Flex` / `SF Pro Text` |
| **Serif Accent (Italic!)** | `--font-serif` | `"Instrument Serif", "Newsreader", Georgia, serif` | `Chartist Serif Italic` |
| **Numeric / Code / Mono** | `--font-mono` | `"JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace` | `Chartist Mono` |

> **Signature Rule — Editorial Emphasis:**
> Wrap **1 to 3 key conceptual words** in your H1/H2 display headlines with `<em class="serif-em">...</em>` using `font-family: var(--font-serif); font-style: italic; font-weight: 400; font-size: 1.07em; letter-spacing: -0.015em; color: var(--ember-300)` (dark) or `var(--ember-700)` (light).
> *Example:* `Institutional F&O, engineered` *`without guesswork.`*

### 5.2 Fluid Type Scale

Synthesized from IPO Decode (`--fs-*`) + Investology (`--ds-text-*`) + Mr. Chartist (`--t-*`):

| Token | Size (`clamp()` / fixed) | Weight | Line-Height | Tracking | Usage |
|---|---|---|---|---|---|
| `--t-hero` | `clamp(2.5rem, 6vw, 4.75rem)` | `700` | `1.02` | `-0.04em` | Landing / blog hero headline |
| `--t-display` | `clamp(2rem, 3.8vw, 3.25rem)` | `600` | `1.06` | `-0.032em` | Major section display titles |
| `--t-title-1` | `clamp(1.5rem, 2.2vw, 2.125rem)` | `600` | `1.14` | `-0.024em` | Performance tab header, reader H1 |
| `--t-title-2` | `1.375rem` (`22px`) | `600` | `1.22` | `-0.02em` | Section subheaders, modal titles |
| `--t-title-3` | `1.1875rem` (`19px`) | `600` | `1.28` | `-0.016em` | Card titles, article list titles |
| `--t-lead` | `clamp(1.0625rem, 1.3vw, 1.25rem)` | `400` | `1.52` | `-0.008em` | Hero lead copy |
| `--t-body` | `0.96875rem` (`15.5px`) | `380` dark / `400` light | `1.60` | `+0.004em` dark / `0` light | General UI body |
| `--t-prose` | `1.125rem` (`18px`) | `400` | `1.72` | `-0.004em` | Long-form lecture articles (`max-width: 68ch`) |
| `--t-label` | `0.84375rem` (`13.5px`) | `500` | `1.35` | `0em` | Nav items, buttons, filters, KPI labels |
| `--t-caption` | `0.75rem` (`12px`) | `500` | `1.25` | `+0.01em` | Badges, timestamps, chart ticks |
| `--t-eyebrow` | `0.71875rem` (`11.5px`) | `600` | `1.10` | `+0.08em` | Uppercase section kickers |
| `--t-num-hero` | `clamp(2.125rem, 4.2vw, 3.25rem)` | `500`–`600` | `1.00` | `-0.03em` | Net Realized P&L hero metric |
| `--t-num-kpi` | `clamp(1.25rem, 1.5vw, 1.625rem)` | `500`–`600` | `1.15` | `-0.02em` | KPI cards, telemetry values |

**Global Typography Rules:**
- `font-synthesis-weight: none;` on `:root` (prevents faux bold distortion)
- `font-feature-settings: "kern", "liga", "calt";`
- `font-variant-numeric: tabular-nums lining-nums;` on all numbers, prices, timestamps, percentages, tables, and counters
- Indian numbering system for INR (`₹30,00,000.00`, `+₹1,42,850.00`) — preserve `Inter`'s `₹` (`U+20B9`) glyph crispness

---

## 6. Layout, Spacing, Radii & Breakpoints

### 6.1 Containers & Rhythm

- **Primary Shell (`--site-w`):** `1240px` (`max-width: min(calc(100vw - 2 * var(--gutter)), 1380px)`) — balanced between Investology's `1104px` and Mr. Chartist's `1520px`
- **Article Reader (`--prose-w`):** `740px` (matching Mr. Chartist's `820px` outer / `68ch` measure)
- **Navbar Height (`--nav-h`):** `56px` mobile / `64px` desktop (`position: sticky; top: 0`)
- **Responsive Gutter (`--gutter`):** `16px` (`<=640px`) → `24px` (`641–1023px`) → `32px` (`1024px+`) → `40px` (`1440px+`)
- **Spacing Scale (4px/8px base):**
  `--sp-1: 4px`, `--sp-2: 8px`, `--sp-3: 12px`, `--sp-4: 16px`, `--sp-5: 24px`, `--sp-6: 32px`, `--sp-7: 48px`, `--sp-8: 64px`, `--sp-9: 96px`

### 6.2 Concentric Border-Radius Scale

Nested shapes always follow **`outer radius = inner radius + padding`** so curves feel optically parallel:

| Token | Value | Usage |
|---|---|---|
| `--r-2xs` | `6px` | Heatmap cells, tiny ticks, inline `<code>` |
| `--r-xs` | `8px` | Compact tags, small inputs, tooltips |
| `--r-sm` | `10px–12px` | Logo tile, nested telemetry stats, dropdown menus |
| `--r-inner` | `12px` | Media thumbnails inside cards, table inner containers |
| `--r-compact` | `16px` | Sidebar cards, KPI cards, callouts |
| `--r-card` | `20px–24px` | Primary panel cards, video container, ticket cards |
| `--r-feature` | `28px–32px` | Hero bento frames, modal sheets |
| `--r-pill` | `999px` | Nav capsules, buttons, topic pills, status badges, search bar |

### 6.3 Breakpoints (Harmonized from All 4 Sites)

| Name | Media Query | Layout Adjustments |
|---|---|---|
| **Compact Mobile** | `max-width: 480px` | Single column, `16px` gutters, `7px` ticket notches, compact KPI values |
| **Mobile** | `max-width: 640px` | Stack article cards & thumbnails, full-width search, floating bottom dock option |
| **Tablet** | `max-width: 960px` | Stack Hero (copy over video), collapse sidebar beneath feed, 2-col KPI grid |
| **Desktop** | `min-width: 1024px` | 2-col Hero (`1.15fr / 1fr`), sticky sidebar (`320px`), 5-col KPI strip |
| **Wide Desktop** | `min-width: 1440px` | Generous `--gutter: 40px`, max shell `1380px`, hero headline max scale |
| **Ultrawide** | `min-width: 1920px` | Optional expansion up to `1520px` shell |
| **Retina Hairline** | `min-resolution: 2dppx` | Switch `--hair-w` from `1px` to `0.5px` (exact IPO Decode & Investology trick!) |

---

## 7. Elevation, Liquid Glass & Ambient Lighting

Instead of heavy drop shadows, every Mr. Chartist surface is crafted from **three stacked micro-layers**:
1. **Top inner sheen** (`inset 0 1px 0 rgba(255,255,255,0.08)` dark / `rgba(255,255,255,0.9)` light)
2. **Hairline perimeter rim** (`inset 0 0 0 var(--hair-w) var(--hair)`)
3. **Hard 1px bottom slab + soft deep cast** (`0 1px 0 var(--slab), 0 12px 28px -16px rgba(0,0,0,0.65)`)

| Token | Dark Formula | Light Formula |
|---|---|---|
| `--shadow-card` | `inset 0 1px 0 rgba(255,255,255,.06), inset 0 0 0 var(--hair-w) var(--hair), 0 1px 0 var(--slab), 0 12px 28px -16px rgba(0,0,0,.65)` | `inset 0 1px 0 #fff, inset 0 0 0 var(--hair-w) var(--hair), 0 1px 0 var(--slab), 0 10px 24px -16px rgba(14,14,16,.14)` |
| `--shadow-card-hover` | `inset 0 1px 0 rgba(255,255,255,.10), inset 0 0 0 var(--hair-w) rgba(233,90,33,.32), 0 1px 0 var(--slab), 0 18px 40px -16px rgba(0,0,0,.78)` | `inset 0 1px 0 #fff, inset 0 0 0 var(--hair-w) rgba(233,90,33,.30), 0 1px 0 var(--slab), 0 14px 32px -14px rgba(14,14,16,.18)` |
| `--shadow-float` | `0 2px 6px rgba(0,0,0,.5), 0 28px 64px -20px rgba(0,0,0,.85)` | `0 2px 6px rgba(14,14,16,.06), 0 28px 64px -20px rgba(14,14,16,.24)` |
| `--glass-bar-bg` | `rgba(14, 14, 16, 0.72)` | `rgba(251, 251, 250, 0.78)` |
| `--glass-blur` | `blur(18px) saturate(180%)` | `blur(18px) saturate(180%)` |
| `--glass-bar-blur` | `blur(12px) saturate(170%)` | `blur(12px) saturate(185%)` |
| **Ambient Corner Glow** | `radial-gradient(ellipse 60% 45% at 88% 0%, rgba(233,90,33,0.14), rgba(233,90,33,0.04) 48%, transparent 100%)` | `radial-gradient(ellipse 60% 45% at 88% 0%, rgba(233,90,33,0.08), transparent 72%)` |

---

## 8. Motion, Easing & Micro-Interactions

Extracted directly from the production stylesheets:

| Token | Value | Use Case |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default entrances, reveals, drawers |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Color/opacity/hover transitions |
| `--ease-spring` | `cubic-bezier(0.32, 1.28, 0.44, 1)` | Pill tabs, button press rebound, pop-ins |
| `--ease-pop` | `cubic-bezier(0.32, 0.72, 0, 1)` | Modal sheets, popovers, dropdowns |
| `--dur-fast` | `0.14s` | Hover color, hairline brighten, button tap |
| `--dur-base` | `0.26s` | Tab switching, panel transitions, accordion |
| `--dur-slow` | `0.48s` | Scroll reveals (`translateY(16px) → 0`) |
| `--dur-draw` | `1.0s` | Chart line stroke draw-in |

**Signature Keyframes to Reuse:**
1. **`pk-live-pulse`** (Sync pill & live market dot): expands `box-shadow` halo from `0 0 0 0 rgba(92,232,188,0.5)` → `0 0 0 7px rgba(92,232,188,0)` over `2s`.
2. **`pk-rise`** (Section entry): `opacity: 0; translate: 0 14px` → `opacity: 1; translate: 0 0` with `60ms` stagger.
3. **`gb-spin`** (`GlowButton` conic prism rim): rotates CSS `@property --gb-spin` from `0deg` → `360deg` in `5.5s linear infinite` (using ember → amber → cyan → white highlight stops).
4. **`fc-fall`** (`FlipClock` market open/expiry countdown): 3D `rotateX(0 → -180deg → -168deg → -180deg)` tactile flap bounce.
5. **`pk-shimmer`** (Loading skeleton): smooth `background-position: -200% 0 → 200% 0` highlight sweep.

**Accessibility Mandatory Rule:**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
@media (prefers-reduced-transparency: reduce) {
  .topbar, .glass-panel {
    backdrop-filter: none !important;
    background: var(--surface) !important;
  }
}
```

---

## 9. Component Recipe Library (Adapted for PK AlgoDesk)

### 9.1 Sticky Glass Topbar + Capsule Nav
- Full-width `position: sticky; top: 0; z-index: 40; height: 64px`
- `background: var(--glass-bar-bg); backdrop-filter: var(--glass-bar-blur); border-bottom: var(--hair-w) solid var(--hair-soft);`
- Center segmented tab capsule: `border-radius: 999px; background: rgba(255,255,255,0.05); padding: 4px; box-shadow: inset 0 1px 2px rgba(0,0,0,0.45), inset 0 0 0 var(--hair-w) var(--hair-soft);`
- Active tab pill: crisp solid fill (`var(--fg)` in high-contrast monochrome or `var(--ember-500)` with white ink), subtle specular top edge `inset 0 1px 0 rgba(255,255,255,0.22)`.
- Right side: `sync-pill` with pulsing green dot (`--up`) + optional dark/light theme toggle button.

### 9.2 `GlowButton` (Primary CTA — Adapted from IPO Decode)
- Outer recessed pill track: `padding: 4px; border-radius: 999px; background: rgba(0,0,0,0.28); box-shadow: inset 0 1px 2px rgba(0,0,0,0.5), inset 0 0 0 0.5px rgba(255,255,255,0.08);`
- Inner pill face: `height: 44px; padding: 0 24px; border-radius: 999px; background: linear-gradient(180deg, rgba(255,255,255,0.18), transparent 52%, rgba(0,0,0,0.16)), var(--ember-500); color: #fff; font: 600 14.5px/1 var(--font-body);`
- Optional animated `1.5px` conic-gradient rim (`#E95A21 → #F9B948 → #FFFFFF → #67A9F9`) rotating subtly on hover or hero CTAs.
- Secondary button: translucent glass pill (`rgba(255,255,255,0.07)` + `inset 0 0 0 1px var(--hair-strong)`).

### 9.3 Perforated "Desk Ticket" Card (Adapted from IPO Decode `TicketWall`)
Use for **Featured EOD Snapshot**, **Latest Lecture Drop**, or **Active Expiry Horizons (W0–M2)**:
- Main body (`--surface`) + Stub (`--ticket-stub`) divided by a dashed perforation (`repeating-linear-gradient(to bottom, var(--hair-strong) 0 4px, transparent 4px 9px)`).
- Dual semicircular radial notches (`10px` desktop / `7px` mobile) punched along the perforation seam.
- Crisp stamped monospace label on stub (`W0 EXPIRY`, `EOD SYNC`, `₹30L MODEL`).

### 9.4 KPI Metric Strip
- 5-column responsive grid (`repeat(5, minmax(0, 1fr))` → `2` col tablet → `1–2` col mobile).
- Each card: `border-radius: var(--r-compact); padding: 18px; background: var(--surface); box-shadow: var(--shadow-card);`
- Top eyebrow label (`12px`, `--fg-3`), hero value (`JetBrains Mono` / tabular `Inter`, `22–24px`, semantic color), concise subtitle (`11.5px`, `--fg-3`).
- Avoid harsh box tinting — color only the **value** or a tiny `6px` dot / `wash` badge.

### 9.5 Ledger Table & Heatmap Calendar
- Header row: `11px` uppercase, `letter-spacing: 0.06em`, `--fg-3`, bottom `var(--hair-w) solid var(--hair)`.
- Numeric columns: right-aligned, `font-family: var(--font-mono); font-variant-numeric: tabular-nums;`.
- Row hover: subtle `background: rgba(255,255,255,0.03)`.
- Status pills (`WIN`, `LOSS`, `FLAT`): `border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 600;` using semantic soft washes (`--up-wash`/`--up`, `--dn-wash`/`--dn`).
- Heatmap cells: `11px × 11px`, `border-radius: 3px`, `gap: 4px`. Use stepped intensity for larger wins/losses (4 opacity stops of `#22C58B` and `#EC4F2B`), empty cells `rgba(255,255,255,0.06)`.

### 9.6 Article Reader (Medium × Mr. Chartist Hybrid)
- Max width `720px–740px`, generous top spacing.
- Cover figure: `border-radius: var(--r-card)`, hairline rim, subtle slab shadow.
- Body paragraphs: `18px–19px` / `1.74` line-height, comfortable `--fg-2` ink (`#D4D4D8` dark / `#2A2A2E` light — slightly softer than pure `#FFF` to prevent eye fatigue).
- Callout blocks: `background: var(--ember-wash)` (or `--up-wash` for green tips), `border-left: 3px solid var(--ember-500)`, `border-radius: 0 12px 12px 0`.
- Inline `<code>`: `JetBrains Mono`, `0.85em`, `background: var(--surface-2)`, hairline inset rim, `border-radius: 6px`.

### 9.7 Always-Dark Footer (Investology Pattern)
Even when Light Mode is active, keep the footer **dark** (`#0B0B0D`) with the subtle `#262B31` blueprint grid and a crisp regulatory/educational disclaimer band (exact `investology.mrchartist.com` `sf dark` + `sf-reg` pattern).

---

## 10. Drop-In Mapping to Existing PK AlgoDesk Website

When you are ready to restyle [styles.css](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Website/styles.css) and [index.html](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Website/index.html), use this direct mapping (zero changes required to `app.js` logic or `data/*.json`!):

| Existing Selector / Token | Current Style | New Styling Bible Target |
|---|---|---|
| `:root` theme default | Pure white `#FFFFFF`, Medium green `#1A8917` | Dark-first `#0E0E10` canvas, `#141417` surface, **PK Ember `#E95A21`** accent (plus optional `.light` toggle to `#FBFBFA`) |
| `.brand-mark` (`PA` circle) | Black circle with `PA` text | Swap to `<img src="new PK algodesk logo.png" alt="PK Algodesk" />` inside `38px × 38px` `border-radius: 10px` with `1px` inner rim |
| `--serif` | `"Newsreader"` (used for ALL body copy) | Reserve **`Instrument Serif Italic`** strictly for **headline accent words & pull quotes**; use **`Inter`** for clean body copy & **`Plus Jakarta Sans`** for headings |
| `--mono` | `"JetBrains Mono"` | Keep `"JetBrains Mono"` + add `tabular-nums lining-nums` globally on figures & tables |
| `.topbar` | `rgba(255,255,255,0.94)` flat | Dark liquid-glass bar `rgba(14,14,16,0.72)` + `blur(16px) saturate(180%)` + `0.5px` Retina hairline |
| `.editorial-hero` | Plain white split hero | Full-bleed dark `#161616` hero band with masked **`#262B31` blueprint grid**, soft top-right **PK Ember radial glow**, serif-italic H1 highlight, and `GlowButton` primary CTA |
| `.btn-primary` | Flat black `#191919` pill | Recessed-track **`GlowButton`** with `#E95A21` ember face, top specular highlight, and hover spring |
| `.pill.active` | Green wash `#ECFDF5` | **PK Ember wash** `rgba(233,90,33,0.14)` + `#F59366` ink + `1px` ember hairline |
| `.sidebar-card` | Flat `#FAFAFA` + `1px #E5E7EB` | Perforated **`Ticket` card** (dark `#141417` / stub `#101013` with corner notches) for Latest EOD Snapshot |
| `.kpi-card`, `.panel-card` | Flat white + solid gray border | Layered slab cards (`inset 0 1px` sheen + `0.5px/1px` hairline rim + `0 1px 0 var(--slab)` bottom edge) |
| `.net-pnl-box` | Plain gray box | Hero KPI ticket block with `--t-num-hero` tabular font & live-sync green pulse dot |
| `equityChart` (`app.js`) | Existing Chart.js styling | Ember `#E95A21` stroke + vertical fade gradient fill + subtle `rgba(255,255,255,0.06)` gridlines |
| `.site-footer` | Light gray strip | Always-dark **blueprint-grid footer** with structured nav columns + educational disclaimer |

---

## 11. Do's, Don'ts & Quality Checklist

### Do
- Use **PK Ember (`#E95A21`)** sparingly for primary actions, active selections, equity curve, and logo identity — let dark charcoal neutrals carry 85%+ of the canvas.
- Reserve **Green (`#5CE8BC` / `#00704F`)** and **Red (`#FF957C` / `#C52A16`)** strictly for **P&L / directional market meaning** — never use green as a generic brand button color.
- Keep `body` weight at `380–400` and tracking `+0.004em` in dark mode to match Mr. Chartist's optical halation compensation.
- Always use `tabular-nums lining-nums` on every INR amount, win rate, trade count, latency ms, and date.
- Provide `prefers-reduced-motion` and `prefers-reduced-transparency` overrides.

### Don't
- Don't mix heavy solid `2px` grey borders with drop shadows — always prefer `inset` hairlines + single-pixel `--slab`.
- Don't overuse *italic serif* — max **1–3 emphasized words per headline** so the voice stays sharp and editorial.
- Don't add neon glow blobs everywhere — keep the corner radial glow subtle (`8–14%` opacity).
- Don't recolor or stretch the `PK` monogram mark; keep its `#161616` grid tile crisp and proportionate.

---

## Companion Files
- Drop-in CSS token library: [design-tokens.css](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Website/design-tokens.css)
- Brand logo source (2048×2048 RGBA): [new PK algodesk logo.png](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Website/new%20PK%20algodesk%20logo.png)
