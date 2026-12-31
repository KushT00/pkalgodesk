# PK AlgoDesk | Options Terminal — Style Bible

> **Complete, source-verified design system & styling specification** extracted directly from `tailwind.config.ts`, `src/index.css`, `index.html`, `components.json`, `src/hooks/useTheme.ts`, `src/hooks/useIsDark.ts`, `src/lib/chartTheme.ts`, `src/components/dashboard/density.ts`, and every UI primitive under `src/components/ui/`.

---

## 1. Design Philosophy & Aesthetic Identity

PK AlgoDesk uses a **macOS-inspired desktop-terminal design language**:

- **Light Mode — "Paper + Ink-Wine"**: Warm off-white archival paper surfaces (`#FEFEFE` → `#F4F5F0` → `#F2F1EA`) paired with deep burgundy-charcoal ink (`#1F0D14`, never harsh pure black `#000000`) and signal orange accents (`#EE6125`).
- **Dark Mode — "Graphite + Orange"**: Neutral cool-graphite elevations (`#161618` → `#1C1D1F` → `#222325` → `#2B2C2E` → `#313235` → `#3D3F42`) inspired by macOS dark mode (deliberately neutral grey rather than OLED pure black) with lifted off-white text (`#F4F5F0`) and orange brand accents.
- **Colour-Vision-Deficiency (CVD) Mode**: Toggled via `data-palette="cvd"` on `<html>`; swaps green/red trading semantics globally to **blue/orange** across every badge, table cell, sparkline, Recharts series, and `lightweight-charts` canvas.
- **Inset Window Architecture**: Content renders inside a rounded elevated "window" (`bg-window`, `rounded-panel`, `shadow-window`) sitting on a deeper backdrop (`bg-window-backdrop`) beside a translucent frosted sidebar (`backdrop-filter: blur(30px) saturate(180%)`).
- **Information Density**: Compact macOS-pro chrome (`13px` base UI text, `28px` push buttons and inputs, `22px` menu rows, `0.5px` Retina hairlines, tabular slashed-zero numbers everywhere).
- **Motion Restraint**: Quiet, fast fades (`120–140ms`) and spring detents (`cubic-bezier(0.32, 0.72, 0, 1)`); content never slides gratuitously onto screen, buttons darken on press instead of shrinking, and `prefers-reduced-motion: reduce` kills all animation globally.
- **Honesty & Accessibility**: Every semantic foreground/background pair verified **WCAG 2.1 AA (≥ 4.5:1)** or **AAA (≥ 7:1)**; coarse-pointer hit areas expand automatically; reduced transparency makes glass materials opaque.

---

## 2. Color System

All colors are stored in `src/index.css` as **raw HSL channel triples** (`H S% L%`) and consumed in Tailwind via:
```ts
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;
```
**Exception**: Material, separator, selection-unfocused, zebra, control-track, and switch-off tokens **embed their own alpha** and are consumed directly as `hsl(var(--<name>))` (no `<alpha-value>`).

### 2.1 Primitive Palette

| Token | HSL | HEX | RGB | Role |
|---|---|---|---|---|
| `--paper-0` | `0 0% 99.6%` | `#FEFEFE` | `rgb(254, 254, 254)` | Lightest card, popover, grouped-row surface |
| `--paper-1` | `72 20% 95.1%` | `#F4F5F0` | `rgb(244, 245, 240)` | Light window canvas & dark primary foreground |
| `--paper-2` | `53 23.5% 93.3%` | `#F2F1EA` | `rgb(242, 241, 234)` | Light window backdrop, sidebar, secondary, muted, surface |
| `--paper-3` | `54 20% 90.2%` | `#EBEAE1` | `rgb(235, 234, 225)` | Light accent hover / sidebar accent |
| `--paper-4` | `51 16.5% 84.5%` | `#DEDCD1` | `rgb(222, 220, 209)` | Light input border primitive |
| `--void-0` | `220 6% 9%` | `#161618` | `rgb(22, 22, 24)` | Dark window backdrop, deepest graphite base, dark bullish fg |
| `--void-1` | `220 5% 11.5%` | `#1C1D1F` | `rgb(28, 29, 31)` | Dark sidebar background & grouped backdrop |
| `--void-2` | `220 5% 14%` | `#222325` | `rgb(34, 35, 37)` | Dark content window & recessed inset surface |
| `--void-3` | `220 4% 17.5%` | `#2B2C2E` | `rgb(43, 44, 46)` | Dark cards, popovers, grouped rows |
| `--void-4` | `220 4% 20%` | `#313235` | `rgb(49, 50, 53)` | Dark secondary, muted, accent, input, sidebar border |
| `--void-5` | `220 4% 25%` | `#3D3F42` | `rgb(61, 63, 66)` | Dark raised control faces (buttons, inputs, active tab) & border |
| `--ink-wine` | `336.7 41% 8.6%` | `#1F0D14` | `rgb(31, 13, 20)` | Light primary ink & dark foreground on bright orange/red fills |
| `--orange-100` | `23.5 86.4% 88.4%` | `#FBDCC8` | `rgb(251, 220, 200)` | Light brand wash (`--wash-brand`) |
| `--orange-300` | `23 89% 69%` | `#F6A06A` | `rgb(246, 160, 106)` | Dark brand text/icon ink (`--primary-ink`) |
| `--orange-400` | `18 87.6% 62%` | `#F37C49` | `rgb(243, 124, 73)` | Primary hover (`--primary-hover`) |
| `--orange-500` | `17.9 85.5% 53.9%` | `#EE6125` | `rgb(238, 97, 37)` | Core brand primary, focus ring, spot chart line |
| `--orange-900` | `15.8 86.1% 22.5%` | `#6B2208` | `rgb(107, 34, 8)` | Dark brand wash & light high-contrast chip text on orange-100 |

### 2.2 Semantic Surface, Ink & Brand Tokens

| Token | Tailwind Class | Light Value (HEX) | Dark Value (HEX) | Usage |
|---|---|---|---|---|
| `--window` | `bg-window` | `paper-1` (`#F4F5F0`) | `void-2` (`#222325`) | Main scrollable content window |
| `--window-backdrop` | `bg-window-backdrop` | `paper-2` (`#F2F1EA`) | `void-0` (`#161618`) | Outer app chrome behind sidebar & inset window |
| `--grouped` | `bg-grouped` | `paper-1` (`#F4F5F0`) | `void-1` (`#1C1D1F`) | System-Settings-style grouped backdrop / blur fallback |
| `--grouped-row` | `bg-grouped-row` | `paper-0` (`#FEFEFE`) | `void-3` (`#2B2C2E`) | Rows sitting inside grouped list containers |
| `--background` | `bg-background` | `var(--window)` | `var(--window)` | Default page background |
| `--foreground` | `text-foreground` | `ink-wine` (`#1F0D14`) | `paper-1` (`#F4F5F0`) | Primary body & title text |
| `--card` | `bg-card` | `paper-0` (`#FEFEFE`) | `void-3` (`#2B2C2E`) | Cards & group boxes |
| `--card-foreground` | `text-card-foreground` | `ink-wine` (`#1F0D14`) | `paper-1` (`#F4F5F0`) | Card content ink |
| `--popover` | `bg-popover` | `paper-0` (`#FEFEFE`) | `void-3` (`#2B2C2E`) | Dialogs, sheets, tooltips, tooltips backdrop |
| `--popover-foreground` | `text-popover-foreground` | `ink-wine` (`#1F0D14`) | `paper-1` (`#F4F5F0`) | Floating surface text |
| `--surface` | `bg-surface` | `paper-2` (`#F2F1EA`) | `void-2` (`#222325`) | Recessed wells, table headers/footers, inner brief tiles |
| `--primary` | `bg-primary` | `orange-500` (`#EE6125`) | `orange-500` (`#EE6125`) | Primary CTA, checked switch/checkbox, active menu item |
| `--primary-foreground` | `text-primary-foreground` | `ink-wine` (`#1F0D14`) | `ink-wine` (`#1F0D14`) | High-contrast ink on orange-500 (5.66:1) |
| `--primary-hover` | `bg-primary-hover` | `orange-400` (`#F37C49`) | `orange-400` (`#F37C49`) | Primary hover state |
| `--primary-ink` | `text-primary-ink` | `18 87% 35.5%` (`#A93B0C`) | `orange-300` (`#F6A06A`) | Brand text links, sidebar icons, PageHeader icons |
| `--secondary` | `bg-secondary` | `paper-2` (`#F2F1EA`) | `void-4` (`#313235`) | Secondary neutral surfaces & badges |
| `--secondary-foreground` | `text-secondary-foreground` | `ink-wine` (`#1F0D14`) | `paper-1` (`#F4F5F0`) | Secondary text |
| `--muted` | `bg-muted` | `paper-2` (`#F2F1EA`) | `void-4` (`#313235`) | Neutral muted chips & backgrounds |
| `--muted-foreground` | `text-muted-foreground` | `337 10% 40%` (`#705C64`) | `220 6% 71%` (`#B1B4B9`) | Descriptions, table headers, secondary labels |
| `--muted-foreground-subtle` | `text-muted-foreground-subtle` | `337 6% 42%` (`#72656A`) | `220 5% 67%` (`#A7A9AF`) | Quietest AA-safe text (kbd hints, footnotes) |
| `--accent` | `bg-accent` | `paper-3` (`#EBEAE1`) | `void-4` (`#313235`) | Subtle highlight (calendar today, row hover) |
| `--accent-foreground` | `text-accent-foreground` | `ink-wine` (`#1F0D14`) | `paper-1` (`#F4F5F0`) | Text on accent |
| `--destructive` | `bg-destructive` | `0.5 46.4% 49%` (`#B74443`) | `3 80% 73%` (`#F18983`) | Errors, kill switch, delete actions |
| `--destructive-foreground` | `text-destructive-foreground` | `#FFFFFF` | `ink-wine` (`#1F0D14`) | Text on destructive button |
| `--border` | `border-border` | `54 12% 85%` (`#DDDCD4`) | `220 4% 25%` (`#3D3F42`) | Default Tailwind border |
| `--input` | `border-input` | `paper-4` (`#DEDCD1`) | `void-4` (`#313235`) | Legacy input border token |
| `--ring` | `ring-ring` | `orange-500` (`#EE6125`) | `orange-500` (`#EE6125`) | Focus ring base hue |
| `--control` | `bg-control` | `#FFFFFF` | `void-5` (`#3D3F42`) | Raised bezel button, input, select, active tab thumb |
| `--knob` | `bg-knob` | `#FFFFFF` | `#FFFFFF` | Switch & slider draggable thumb |

### 2.3 Alpha-Embedded Materials, Separators & Selection Tokens

> Always consume these as `hsl(var(--x))` — never add Tailwind opacity modifiers like `/50`.

| Token | Light Mode | Dark Mode | Reduced Transparency | Usage |
|---|---|---|---|---|
| `--material-sidebar` | `54 18% 91% / 0.78` | `220 5% 12% / 0.72` | `--paper-2` / `--void-1` | Frosted source-list sidebar |
| `--material-toolbar` | `72 20% 96% / 0.80` | `220 5% 15% / 0.82` | `--paper-1` / `--void-2` | Frosted sticky top toolbar (`.mac-toolbar`) |
| `--material-menu` | `0 0% 99.6% / 0.90` | `220 4% 19% / 0.90` | `--paper-0` / `--void-3` | Menus, popovers, selects, palette, mobile drawer (`.mac-menu`) |
| `--material-sheet-scrim` | `337 41% 8.6% / 0.20` | `0 0% 0% / 0.45` | *(unchanged)* | Modal/sheet backdrop overlay |
| `--separator` | `337 20% 12% / 0.11` | `0 0% 100% / 0.09` | *(unchanged)* | Standard hairline divider & card border |
| `--separator-strong` | `337 20% 12% / 0.18` | `0 0% 100% / 0.15` | *(unchanged)* | Table header rule, outline badge, window rim |
| `--selection-focused` | `var(--orange-500)` | `var(--orange-500)` | *(unchanged)* | Focused sidebar row pill (`group-focus-within/source`) |
| `--selection-focused-foreground` | `var(--ink-wine)` | `var(--ink-wine)` | *(unchanged)* | Text/icon on focused selection pill |
| `--selection-unfocused` | `337 10% 12% / 0.08` | `0 0% 100% / 0.10` | *(unchanged)* | Active sidebar row when focus is elsewhere |
| `--zebra` | `54 20% 40% / 0.05` | `0 0% 100% / 0.03` | *(unchanged)* | Alternating even table rows (`.zebra-rows`) |
| `--control-track` | `337 10% 12% / 0.07` | `0 0% 100% / 0.07` | *(unchanged)* | Segmented control trays, ghost hover, progress track |
| `--switch-off` | `337 8% 12% / 0.16` | `0 0% 100% / 0.16` | *(unchanged)* | Off-state switch track & slider track |

### 2.4 Trading Semantic Colors & Washes

| Token | Light (HEX) | Dark (HEX) | CVD Light (HEX) | CVD Dark (HEX) | Role |
|---|---|---|---|---|---|
| `--bullish` | `152 48% 29%` (`#266D4C`) | `148.9 45.5% 63.3%` (`#77CCA0`) | `212 80% 36%` (`#1257A5`) | `211 85% 70%` (`#71B0F4`) | Profit, buy, put OI support, long buildup |
| `--bullish-foreground` | `#FFFFFF` | `void-0` (`#161618`) | `#FFFFFF` *(inherited)* | `void-0` (`#161618`) | Text on bullish buttons |
| `--bearish` | `1 55% 42%` (`#A63230`) | `3 80% 73%` (`#F18983`) | `24 90% 33%` (`#A04508`) | `28 90% 62%` (`#F59847`) | Loss, sell, call OI resistance, short buildup |
| `--bearish-foreground` | `#FFFFFF` | `ink-wine` (`#1F0D14`) | `#FFFFFF` *(inherited)* | `void-0` (`#161618`) | Text on bearish buttons |
| `--warning` | `37 57.5% 31.4%` (`#7E5B22`) | `40 56.5% 71.2%` (`#DFC38C`) | *(unchanged)* | *(unchanged)* | Long unwinding, gamma flip, caution, Beta badge |
| `--info` | `212.6 80% 33.3%` (`#114F99`) | `211 78% 68%` (`#6EABED`) | *(unchanged)* | *(unchanged)* | Short covering, cached/info state, EM bands |
| `--product` | `212.6 80% 33.3%` (`#114F99`) | `211 78% 68%` (`#6EABED`) | *(unchanged)* | *(unchanged)* | Product cross-link tint |
| `--wash-profit` | `144.5 35.5% 87.8%` (`#D5EBDE`) | `147.5 30% 15.7%` (`#1C3427`) | `212 70% 93%` (`#E1ECFA`) | `214 40% 16%` (`#182739`) | Bullish / LB chip & toast fill |
| `--wash-loss` | `4.4 62.8% 91.6%` (`#F7DEDC`) | `1.3 43.7% 20.2%` (`#4A1E1D`) | `26 85% 91%` (`#FCE5D5`) | `26 45% 16%` (`#3B2616`) | Bearish / SB chip & toast fill |
| `--wash-warning` | `39 63.6% 89.2%` (`#F5E9D2`) | `38 40% 12%` (`#2B2212`) | *(unchanged)* | *(unchanged)* | Warning / LU / Beta chip fill |
| `--wash-brand` | `orange-100` (`#FBDCC8`) | `orange-900` (`#6B2208`) | *(unchanged)* | *(unchanged)* | Brand / Sample data / New chip / ATM row tint |
| `--wash-info` | `215 89.5% 96.3%` (`#EDF4FE`) | `214 34% 10%` (`#111822`) | *(unchanged)* | *(unchanged)* | Info / SC / product wash |
| `--wash-itm` | `40 30% 95%` (`#F6F4EE`) | `220 6% 18%` (`#2B2D31`) | *(unchanged)* | *(unchanged)* | In-the-money strike shading in option chains |

**OI Build-up Semantic Mapping** (`src/components/ui/buildup-badge.tsx`):

| Code | Label | Meaning | Visual Style |
|---|---|---|---|
| `LB` | Long build-up | Price ↑ OI ↑: fresh longs | `bg-wash-profit text-bullish border-bullish/25` |
| `SB` | Short build-up | Price ↓ OI ↑: fresh shorts | `bg-wash-loss text-bearish border-bearish/25` |
| `SC` | Short covering | Price ↑ OI ↓: shorts exiting | `bg-wash-info text-info border-info/25` |
| `LU` | Long unwinding | Price ↓ OI ↓: longs exiting | `bg-wash-warning text-warning border-warning/30` |

### 2.5 Chart Color Tokens

| Token | `chartColors.*` | Light (HEX) | Dark (HEX) | Semantic Mapping |
|---|---|---|---|---|
| `--chart-grid` | `chartColors.grid` | `54 14% 89%` (`#E7E6DF`) | `220 4% 20%` (`#313235`) | Horizontal dashed gridlines (`3 3`) |
| `--chart-axis` | `chartColors.axis` | `337 10% 40%` (`#705C64`) | `220 6% 71%` (`#B1B4B9`) | Axis ticks & stroke |
| `--chart-1` | `c1`, `primary`, `spot` | `orange-500` (`#EE6125`) | `orange-500` (`#EE6125`) | Spot / primary series / max pain line |
| `--chart-2` | `c2`, `iv` | `212.6 80% 33.3%` (`#114F99`) | `211 78% 68%` (`#6EABED`) | Implied volatility / navy series |
| `--chart-3` | `c3`, `vix` | `38 46.9% 47.3%` (`#B18840`) | `40 56.5% 71.2%` (`#DFC38C`) | India VIX / gold series |
| `--chart-4` | `c4` | `253 60% 56%` (`#694BD2`) | `255 68% 80%` (`#BBA9EF`) | Categorical violet series |
| `--chart-5` | `c5` | `178.6 70% 30%` (`#178280`) | `178 55% 70%` (`#88DDDA`) | Categorical teal series |
| `--chart-6` | `c6`, `dii` | `340 48% 40%` (`#973556`) | `340 40% 68%` (`#CE8DA3`) | Categorical rose / DII flows |
| `--chart-4-ink` | — | `253 55% 45%` (`#4F34B2`) | `var(--chart-4)` | AA-safe text ink on 10% violet wash |
| `--chart-5-ink` | — | `178.6 70% 23%` (`#126462`) | `var(--chart-5)` | AA-safe text ink on 10% teal wash |
| `--chart-fii` | `fii` | `209 57% 32%` (`#235380`) | `209 54.8% 81.8%` (`#B7D1EA`) | FII institutional flows |
| `--chart-call` | `call` | `var(--bearish)` | `var(--bearish)` | Call (CE) OI / resistance (Indian convention) |
| `--chart-put` | `put` | `var(--bullish)` | `var(--bullish)` | Put (PE) OI / support (Indian convention) |

> **Indian Market Convention**: In `chartTheme.ts`, Calls (`CE`) = resistance = bearish/red (`--chart-call`), Puts (`PE`) = support = bullish/green (`--chart-put`). In CVD mode, they automatically remap to orange (`CE`) and blue (`PE`).

### 2.6 Sidebar Tokens

| Token | Light | Dark |
|---|---|---|
| `--sidebar-background` | `paper-2` (`#F2F1EA`) | `void-1` (`#1C1D1F`) |
| `--sidebar-foreground` | `337 14% 22%` (`#403036`) | `220 6% 84%` (`#D4D5D9`) |
| `--sidebar-accent` | `paper-3` (`#EBEAE1`) | `void-3` (`#2B2C2E`) |
| `--sidebar-accent-foreground` | `ink-wine` (`#1F0D14`) | `paper-1` (`#F4F5F0`) |
| `--sidebar-border` | `54 12% 85%` (`#DDDCD4`) | `220 4% 20%` (`#313235`) |
| `--sidebar-ring` | `orange-500` (`#EE6125`) | `orange-500` (`#EE6125`) |

### 2.7 Verified WCAG 2.1 Contrast Ratios

Every core pairing passes **AA (≥ 4.5:1)** or **AAA (≥ 7:1)**:

| Mode | Foreground / Background | Ratio | Grade |
|---|---|---|---|
| Light | `ink-wine` on `paper-0` (card) | **18.49:1** | AAA |
| Light | `ink-wine` on `paper-1` (window) | **17.02:1** | AAA |
| Light | `ink-wine` on `paper-2` (surface) | **16.47:1** | AAA |
| Light | `muted-fg` on `paper-0` / `paper-1` | **6.12:1 / 5.63:1** | AA |
| Light | `muted-fg-subtle` on `paper-1` | **5.06:1** | AA |
| Light | `primary-ink` on `paper-0` / `paper-1` | **6.28:1 / 5.78:1** | AA |
| Light | `ink-wine` on `orange-500` (primary button) | **5.66:1** | AA |
| Light | `orange-900` on `orange-100` (badge) | **8.71:1** | AAA |
| Light | `bullish` on `wash-profit` | **4.97:1** | AA |
| Light | `bearish` on `wash-loss` | **5.27:1** | AA |
| Light | `warning` on `wash-warning` | **5.13:1** | AA |
| Light | `info` on `wash-info` | **7.29:1** | AAA |
| Light | `#FFFFFF` on `bullish` / `bearish` / `destructive` | **6.17 / 6.67 / 5.31:1** | AA |
| Dark | `paper-1` on `void-2` (window) / `void-3` (card) | **14.35 / 12.76:1** | AAA |
| Dark | `muted-fg` on `void-2` / `void-3` | **7.56 / 6.72:1** | AAA / AA |
| Dark | `muted-fg-subtle` on `void-3` | **5.95:1** | AA |
| Dark | `orange-300` on `orange-900` (badge) | **5.47:1** | AA |
| Dark | `orange-300` on `void-2` | **7.61:1** | AAA |
| Dark | `bullish` on `wash-profit` | **6.96:1** | AA |
| Dark | `bearish` on `wash-loss` | **5.78:1** | AA |
| Dark | `warning` on `wash-warning` | **9.19:1** | AAA |
| Dark | `info` on `wash-info` | **7.40:1** | AAA |
| Dark | `void-0` on `bullish` (buy btn) | **9.40:1** | AAA |
| Dark | `ink-wine` on `bearish` (sell btn) | **7.68:1** | AAA |
| CVD-Light | `bullish` on `wash-profit` / `bearish` on `wash-loss` | **6.00 / 5.17:1** | AA |
| CVD-Dark | `bullish` on `wash-profit` / `bearish` on `wash-loss` | **6.64 / 6.42:1** | AA |
| CVD-Dark | `void-0` on `bullish` / `void-0` on `bearish` | **7.93 / 8.14:1** | AAA |

> **Why Badges Use `--orange-900` in Light Mode**: `--primary-ink` (`#A93B0C`) on `--orange-100` (`#FBDCC8`) only achieves **4.87:1** (and earlier tuned notes measured ~3.75:1 before darkening), so `Badge` default explicitly pairs `text-[hsl(var(--orange-900))]` (**8.71:1 AAA**) in light mode and `dark:text-primary-ink` (**5.47:1 AA**) in dark mode.

---

## 3. Typography

### 3.1 Font Families (loaded via `<link>` in `index.html`, never `@import`)

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..800&family=Plus+Jakarta+Sans:ital,wght@0,500..800;1,500..800&family=JetBrains+Mono:wght@400;500&display=swap"
/>
```

| Token | Stack | Role | OpenType Features |
|---|---|---|---|
| `font-sans` | `Inter, system-ui, -apple-system, Segoe UI, sans-serif` | All UI copy, buttons, labels, dialogs, menus | `"cv11" 1, "ss01" 1`, `optical-sizing: auto` |
| `font-num` | `Inter, system-ui, -apple-system, sans-serif` | Prices, OI, Greeks, tables, numeric inputs | `"tnum" 1, "zero" 1, "cv11" 1` (`tabular-nums slashed-zero`) |
| `font-display` | `"Plus Jakarta Sans", Inter, system-ui, sans-serif` | Page `h1` & card titles (`h2–h4`, `[data-card-title]`) only | `word-spacing: 0.14em` *(fixes tight bold spaces!)* |
| `font-mono` | `"JetBrains Mono", ui-monospace, SF Mono, Menlo, monospace` | `kbd`, `code`, `pre`, `samp`, paths, shortcuts | `"liga" 0, "zero" 1` |

### 3.2 Type Scale (macOS-mapped to Inter)

Root `html` font-size is `16px` (`text-rendering: optimizeLegibility`, `-webkit-font-smoothing: antialiased`). Body defaults to **`13px / 18px`**, weight `400`, tracking `-0.003em`.

| Tailwind Utility | Size | Line Height | Tracking | Weight | Typical Usage |
|---|---|---|---|---|---|
| `text-micro` | `10px` | `13px` | `0.01em` | `500` | Badges (`18px` tall), tiny metadata, `kbd` in sidebar |
| `text-label` | `11px` | `14px` | `0` | `600` | Table column headers (`th`), sidebar group labels, stat labels |
| `text-body-sm` | `12px` | `16px` | — | `400` | Compact buttons (`sm`/`pill`), tooltips, descriptions, footnotes |
| `text-body` | `13px` | `18px` | `-0.003em` | `400` | Default UI text, table cells, inputs, buttons, menu items |
| `text-headline` | `13px` | `18px` | — | `600` | Card subheaders, alert titles, section headings |
| `text-lead` | `15px` | `20px` | — | `500` | Toolbar scroll-in title, brief headline, prominent KPI values |
| `text-title` | `17px` | `22px` | `-0.005em` | `600` | `DialogTitle`, `SheetTitle` (rendered in `font-sans`) |
| `text-display` | `22px` | `28px` | `-0.01em` | `700` | `PageHeader` `h1` (`font-display`) |
| `text-num-hero` | `28px` | `32px` | `-0.01em` | `600` | Hero index LTP, primary gauge numbers (`font-num`) |

**Base HTML Heading Defaults** (`src/index.css`):
- `h1`: `1.375rem` (`22px`), `font-display`, weight `700`, `line-height: 1.2`, `letter-spacing: -0.01em`, `word-spacing: 0.14em`
- `h2`: `1.0625rem` (`17px`), `letter-spacing: -0.005em`
- `h3`: `0.9375rem` (`15px`), `letter-spacing: -0.005em`
- `h4`: `0.8125rem` (`13px`), `letter-spacing: -0.005em`
- `CardTitle`: `font-display text-[14px] font-bold leading-snug` (`data-card-title`)
- **Coarse Pointer Safety**: `Input` switches to `16px` (`text-base`) on touch devices to prevent iOS auto-zoom on focus.

### 3.3 Numeric Formatting Rules
- Always use `font-num tabular-nums` on dynamic prices, percentages, OI, Greeks, clock readouts, and counts so digits never jitter on live ticks.
- Tables, `<td>`, and `<input type="number">` automatically receive `tabular-nums slashed-zero` globally.
- Chart axis ticks (`compactAxisTick` in `chartTheme.ts`) use **Indian numbering** (`950`, `14k`, `−40k`, `1.2L`, `12L`, `1.5Cr`) with the **typographic minus `−`** (U+2212), never hyphen `-`.

---

## 4. Layout, Grid, Spacing & Density

### 4.1 App Shell Geometry
- **Outer Container**: `flex h-svh w-full overflow-hidden bg-window-backdrop`
- **Sidebar (`sidebar.tsx`)**:
  - Expanded width: **`15rem` (`240px`)**
  - Mobile drawer width: **`17rem` (`272px`)**
  - Collapsed icon rail: **`3.5rem` (`56px`)**
  - Toggle shortcut: **`Ctrl+B` / `⌘B`** (persisted in `sidebar:state` cookie for 7 days)
- **Inset Content Window (`DashboardLayout.tsx`)**:
  - Desktop (`md+`): `md:my-2 md:mr-2 md:rounded-panel md:shadow-window bg-window`
  - Mobile (`<md`): Edge-to-edge full width/height
- **Sticky Top Toolbar**: `h-[52px] shrink-0 sticky top-0 z-30 mac-toolbar px-2.5 sm:px-3`
- **Global Sample Banner** *(conditional)*: `h-8` (`32px`) directly beneath toolbar
- **Main Scroll Area**: `flex-1 overflow-auto px-3 py-3 sm:px-4 lg:px-5 lg:py-4`
- **Bottom Status Footer**: `24px` Finder-style bar (wraps disclaimer below `lg`)

### 4.2 Dashboard Density Modes (`src/components/dashboard/density.ts`)

| Property | `comfortable` *(default)* | `compact` *(Scalper / Expiry presets)* |
|---|---|---|
| Grid gap | `gap-3` (`12px`) | `gap-2` (`8px`) |
| Vertical stack | `space-y-3` (`12px`) | `space-y-2` (`8px`) |
| Card padding | `p-4` (`16px`) | `p-3` (`12px`) |
| Horizontal pad | `px-4` (`16px`) | `px-3` (`12px`) |
| Card header pad | `px-4 pt-3.5 pb-2.5` | `px-3 pt-2.5 pb-2` |
| Table cell vertical | `py-1.5` (`6px`) | `py-1` (`4px`) |
| Section header | `pt-4 pb-2` | `pt-3 pb-1.5` |

### 4.3 Standard Grid Patterns
- **KPI Strip (`STAT_GROUP`)**: `grid gap-px overflow-hidden rounded-tile border border-separator bg-separator shadow-card` — uses `1px` `bg-separator` gaps between solid card cells (System-Settings inset grid look!) in `2 → 4 → 6/8` column responsive breakpoints.
- **Dashboard Grids**: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4` (indices, brief, positioning), `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6` (sectors), `grid-cols-1 lg:grid-cols-5` (3:2 split for expiries & VIX).
- **Detail Workbenches**: `grid xl:grid-cols-[1fr_340px]` (GEX profile + key levels), `grid xl:grid-cols-[3fr_2fr]` (FII gauge + summary, futures term structure + rollover compare).

### 4.4 Z-Index Layer Map

| Layer | Z-Index | Components |
|---|---|---|
| Base content window | `z-10` | Content window wrapper, sticky `TableHeader` |
| Unified sticky toolbar | `z-30` | `.mac-toolbar` header |
| Overlays & floating UI | `z-50` | Dialog/Sheet scrims & content, Popover, Select, DropdownMenu, Tooltip |
| Accessibility escape | `z-[100]` | `.skip-link` ("Skip to content") |

### 4.5 Touch & Responsive Conventions
- **Coarse-pointer target expansion** (`button.tsx`): `@media (pointer: coarse)` expands compact `sm`, `icon`, and `pill` buttons by `6px` on every side via `::after { inset: -6px }` (WCAG 2.5.8).
- Default `Button`, `Input`, and `SelectTrigger` heights grow from `h-7` (`28px`) → **`h-9` (`36px`)** on touch screens.
- Mobile dialogs become **bottom sheets** (`rounded-t-panel`, sliding up from bottom); `sm+` dialogs drop from **`top: 60px`** just beneath the toolbar.

---

## 5. Border Radius Scale (macOS Geometry)

| Token | Value | Applied To |
|---|---|---|
| `rounded-chip` | `4px` | Badges, `BuildupBadge`, menu item highlights (`SelectItem`, `DropdownMenuItem`), `kbd` pills |
| `rounded-sm` | `5px` | Text fields (`Input`), active segment thumb (`TabsTrigger`, `Toggle`), tooltips, skeleton shimmer |
| `rounded-pill` | `6px` | Push buttons (`Button`), segmented control trays (`TabsList`, `ToggleGroup`), `SelectTrigger`, sidebar rows |
| `rounded-tab` | `6px` | Tab buttons (alias) |
| `rounded-md` | `8px` | Dropdown & Select floating menu panels |
| `rounded-tile` | `10px` | Inset stat groups (`STAT_GROUP`), `Alert` boxes |
| `rounded-card` / `rounded-lg` | `10px` (`--radius: 0.625rem`) | `Card` group boxes |
| `rounded-panel` | `12px` | Inset desktop content window, `Dialog`, `Sheet`, `Popover`, `Sonner` toast |
| `rounded-capsule` | `999px` | Pill buttons, `Switch`, `Slider`, `Progress`, scrollbar thumbs, close `X` icon button |

---

## 6. Elevation, Shadows, Hairlines & Materials

### 6.1 Hairlines (Retina-Aware)
- `--hairline: 1px` on standard displays; automatically halves to **`0.5px`** via `@media (min-resolution: 2dppx)`.
- Utility classes (inset `box-shadow`, never shifts layout!):
  - `.hairline` — all 4 sides (`0 0 0 var(--hairline) hsl(var(--separator))`)
  - `.hairline-b` / `.hairline-t` / `.hairline-l` — single-edge dividers

### 6.2 Elevation Shadows

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--shadow-card` (`--shadow-1`) | `0 0.5px 1px rgb(28 22 16 / 0.08)` | `0 1px 2px rgb(0 0 0 / 0.3)` | Cards, `STAT_GROUP` |
| `--shadow-card-hover` (`--shadow-2`) | `0 1px 2px rgb(28 22 16 / 0.06), 0 4px 12px rgb(28 22 16 / 0.07)` | `0 2px 6px rgb(0 0 0 / 0.35), 0 10px 28px rgb(0 0 0 / 0.4)` | Hovered cards / elevated wells |
| `--shadow-float` (`--shadow-3`) | `0 0 0 0.5px rgb(28 22 16 / 0.1), 0 10px 30px rgb(28 22 16 / 0.16), 0 2px 6px rgb(28 22 16 / 0.06)` | `inset 0 0.5px 0 rgb(255 255 255 / 0.1), 0 0 0 0.5px rgb(0 0 0 / 0.6), 0 10px 30px rgb(0 0 0 / 0.5)` | Menus, popovers, dialogs, sheets, tooltips, toasts |
| `--shadow-control` | `0 0 0 0.5px rgb(28 22 16 / 0.14), 0 0.5px 1.5px rgb(28 22 16 / 0.16)` | `inset 0 0.5px 0 rgb(255 255 255 / 0.12), 0 0 0 0.5px rgb(0 0 0 / 0.5), 0 1px 1.5px rgb(0 0 0 / 0.35)` | Bezel push buttons, inputs, selects, active tab thumbs, checkboxes |
| `--shadow-window` | `0 0 0 0.5px hsl(var(--separator-strong)), 0 1px 3px rgb(28 22 16 / 0.05)` | `0 0 0 0.5px rgb(255 255 255 / 0.08), 0 1px 3px rgb(0 0 0 / 0.4)` | Inset content window frame |
| `--focus-ring` (`shadow-focus`) | `0 0 0 3px hsl(var(--orange-500) / 0.5)` | *(same)* | Universal accessible focus ring |
| `--shadow-ember` *(legacy alias)* | `var(--focus-ring)` | *(same)* | Legacy alias kept across ~25 files |

> Notice the subtle craft in dark mode: **only floating surfaces & controls** receive the crisp `inset 0 0.5px 0 rgb(255 255 255 / 0.10–0.12)` top rim highlight — mimicking physical macOS glass/graphite lighting.

### 6.3 Translucent Materials & Fallbacks
- **`[data-sidebar="sidebar"]`**, **`.mac-toolbar`**, **`.mac-menu`**, and **`.material`** all apply:
  ```css
  -webkit-backdrop-filter: blur(30px) saturate(180%);
  backdrop-filter: blur(30px) saturate(180%);
  ```
- **Fallbacks**:
  - `@media (prefers-reduced-transparency: reduce)` swaps material vars to solid opaque paper/void surfaces.
  - `@supports not (backdrop-filter: blur(1px))` swaps sidebar, toolbar, and menu backgrounds to solid `hsl(var(--grouped))`.
- **Recharts Tooltip Glass**: `backdropFilter: "blur(24px) saturate(180%)"` on `hsl(var(--popover) / 0.96)`.

---

## 7. Motion, Easing & Keyframes

### 7.1 Durations & Curves

| Token | Value | Role |
|---|---|---|
| `duration-fast` / `--dur-fast` | `120ms` | Focus ring, button press, hover, tooltip fade, skip link |
| `--dur-page` | `140ms` | Route transition (`.page-transition`) |
| `duration-base` / `duration-hover` | `200ms` | Tabs, switches, popovers, dialogs close, accordion |
| `duration-sheet` | `280ms` | Dialog/sheet open spring |
| `duration-settle` | `500ms` | Longer settle transitions |
| `--ease-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast start, long graceful settle |
| `--ease-press` | `cubic-bezier(0.25, 1, 0.5, 1)` | Pressed micro-response |
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Standard enter/hover |
| `--ease-spring` | `cubic-bezier(0.32, 0.72, 0, 1)` | macOS spring detent (tabs, switch knob, sheets, menus) |

### 7.2 Keyframes & Animations
- **`fade-in`** (`0 → 1` opacity, `140ms ease-out`): Used on `.animate-fade-in` and `.page-transition`.
- **`shimmer`** (`background-position: 200% 0 → -200% 0`, `2s ease-in-out infinite`): Used on `.skeleton-shimmer` (`Skeleton`).
- **`accordion-down` / `accordion-up`** (`0.2s ease-out` animating `--radix-accordion-content-height`).
- **Global Reduced Motion**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

---

## 8. Component Style Recipes (`src/components/ui/*` + Core Chrome)

- **Buttons (`button.tsx`)**: Compact `h-7 px-3 rounded-pill font-medium shadow-control active:brightness-95 disabled:opacity-40`.
  - Variants: `default` (orange return-key CTA — **one per view**), `destructive`, `outline`, `secondary` (raised bezel `bg-control`), `ghost`, `link` (`text-primary-ink`), `buy` (`bg-bullish`), `sell` (`bg-bearish`).
  - Sizes: `default` (`h-7`), `sm` (`h-6 text-body-sm`), `lg` (`h-8 px-4`), `icon` (`h-7 w-7`), `pill` (`h-6 rounded-capsule`).
- **Badges (`badge.tsx`)**: `h-[18px] rounded-chip px-1.5 text-micro font-semibold`. Variants: `default` (brand orange-100/900), `secondary`, `destructive`, `outline`, `bullish`, `bearish`, `warning` (border-only `border-warning/40`), `info`, `neutral`.
- **Cards (`card.tsx`)**: `rounded-card border border-separator bg-card shadow-card`. Header `px-4 pb-2 pt-3.5`, Title `14px font-display font-bold`, Content `px-4 pb-4 pt-0`.
- **PageHeader (`PageHeader.tsx`)**: Sits **directly on the window surface (never inside a card)**. `h1` at `22px` `font-display` with `h-5 w-5 text-primary-ink` icon. Drops redundant sidebar-group eyebrows automatically.
- **Inputs (`input.tsx`)**: `h-7 rounded-sm bg-control px-2 shadow-control` (no border; invalid state adds `shadow-[0_0_0_2px_hsl(var(--destructive)/0.6)]`; focus combines bezel + 3px focus ring).
- **Select (`select.tsx`)**: Push-button trigger with `ChevronsUpDown` icon; floating `.mac-menu rounded-md p-[5px]`; items `min-h-[22px] rounded-[4px] pl-6` with left checkmark & solid orange highlight on focus.
- **Tabs / Segmented Controls (`tabs.tsx`, `toggle-group.tsx`)**: `h-7 rounded-pill bg-control-track p-0.5` tray; active item raises with `bg-control text-foreground shadow-control rounded-[5px]` via `ease-spring`.
- **Switch (`switch.tsx`)**: `40×24px` (`h-6 w-10 rounded-capsule`), `bg-primary` checked / `--switch-off` unchecked, `20×20px` white knob sliding `translate-x-4`.
- **Slider (`slider.tsx`)**: `4px` track (`h-1`), `bg-primary` fill range, `20×20px` shadowed white knob(s).
- **Checkbox (`checkbox.tsx`)**: `16×16px rounded-[4px] bg-control shadow-control`, orange checked fill with `Check` (`strokeWidth={3}`).
- **Progress (`progress.tsx`)**: `6px` (`h-1.5`) rounded-capsule tray with smooth `translateX` orange indicator.
- **Tables (`table.tsx`)**: Wrapped in auto-focusable horizontal scroll container (`useScrollFocusable`). Sticky `bg-surface` `thead` (`h-7 text-label`) with inset `--separator-strong` bottom hairline; alternating `.zebra-rows` `tbody` (no row border lines!) with `hover:bg-control-track` & `data-[state=selected]:bg-wash-brand/60`; `hairline-t bg-surface` `tfoot`.
- **Dialogs (`dialog.tsx`)**: `max-w-lg rounded-panel bg-popover p-5 shadow-float`, `top-[60px]` on desktop / bottom sheet on mobile, `24×24px` circular close button (`X` stroke `2.25`).
- **Sheets (`sheet.tsx`)**: Side inspector `w-[min(380px,90vw)] rounded-l-panel border-l border-separator bg-popover p-5 shadow-float`.
- **Popovers & DropdownMenus**: `.mac-menu` frosted glass, `zoom-in-[0.98] fade-in-0 duration-base ease-spring`.
- **Command Palette (`command.tsx`)**: Spotlight-style; search row has **no focus ring** — uses an inset `2px` bottom orange underline (`shadow-[inset_0_-2px_0_hsl(var(--primary)/0.7)]`).
- **Tooltips (`tooltip.tsx`)**: Quiet macOS help tags — `rounded-sm bg-popover px-2 py-1 text-body-sm shadow-float` (delay `400ms` via `TooltipProvider`).
- **Alerts (`alert.tsx`)**: `rounded-tile border p-3`, icon anchored at `left-3 top-3`. Variants: `default`, `destructive`, `warning` (`bg-warning/[0.06] border-warning/30`).
- **Toasts (`sonner.tsx`)**: `.mac-menu rounded-panel border-0`, semantic status tints (`wash-profit`, `wash-loss`, `wash-warning`, `wash-info`).
- **Accordion (`accordion.tsx`)**: `.hairline-b` dividers, `ChevronRight` rotating `90°` on open via `ease-spring`.
- **Calendar (`calendar.tsx`)**: `react-day-picker` styled with `buttonVariants({ variant: "ghost" })` `36×36px` day cells, `bg-primary` selected, `bg-accent` today.
- **Scrollbars**: Global thin overlay thumbs (`10px` box with `3px` transparent padding-box border = crisp `4px` pill thumb at `18%` fg opacity, `32%` on hover). `.scrollbar-hide` utility hides scrollbars on horizontal pill bars.

---

## 9. Data Visualization & Chart Styling

### 9.1 Recharts Theme (`src/lib/chartTheme.ts`)
- **Zero hex values in charts** — every color uses `hsl(var(--...))` so charts flip live on dark/light/CVD changes with zero manual repainting.
- **Grid**: `stroke: chart-grid`, `strokeDasharray: "3 3"`, `vertical: false`.
- **Axes**: `stroke: chart-axis`, `tickLine: false`, `tickMargin: 6`, `fontSize: 11px Inter`.
- **Tooltip**: Frosted popover (`popover / 0.96`, `blur(24px) saturate(180%)`, `border-radius: 10px`, `--shadow-float`, `12px Inter tabular-nums slashed-zero`). Label: `11px`, weight `650`, tracking `0.04em`.
- **Cursors**: Line/Area dashed `muted-foreground / 0.45` (`3 3`); Bar highlight wash `foreground / 0.05`.
- **Payoff Charts**: Single `<Area>` split at `y=0` via `zeroCrossOffset()` gradient — `bullish / 0.18` profit fill above, `bearish / 0.18` loss fill below; `foreground` expiry line, `chart-1` (`primary`) today T+0 & spot lines, `warning` breakevens, `info / 0.08` expected-move band.
- **Categorical Series Order**: `c1` (orange) → `c2` (blue) → `c3` (gold) → `c4` (violet) → `c5` (teal) → `c6` (rose).

### 9.2 Canvas / `lightweight-charts` (`StockChart.tsx` & `useIsDark.ts`)
- `useChartThemeKey()` watches `<html class="dark" data-palette="...">` via `MutationObserver` and re-resolves concrete HSL strings via `getComputedStyle`.
- **Overlay Price Lines**:
  - `callWall` → `chart-call` (`LargeDashed`, `1px`)
  - `putWall` → `chart-put` (`LargeDashed`, `1px`)
  - `flip` → `warning` (`Solid`, `2px`)
  - `maxPain` → `chart-1` (`Dotted`, `1px`)
  - `absGamma` → `info` (`LargeDashed`, `1px`)
  - `breakeven` → `primary` (`Solid`, `2px`)
  - `EM ±1σ/±2σ cone` → `info` (`Dashed` `0.85` / `SparseDotted` `0.50`, `1px`)

### 9.3 Inline SVG Sparklines (`MiniChart.tsx`)
- Zero chart-library overhead; `strokeWidth={1.4}`, `vectorEffect="non-scaling-stroke"`, vertical gradient fill (`0.22 → 0`), optional dashed previous-close baseline (`muted-foreground / 0.6`, `3 3`), auto-colored `bullish`/`bearish` against baseline or first point.

### 9.4 Heatmaps (`OIHeatmap.tsx`, `SectorHeatmap.tsx`, `PnlHeatTable.tsx`)
- **OI Heatmap**: `tokenColor("chart-call" | "chart-put", 0.08 + intensity * 0.72)`.
- **Sector Heatmap**: `0.06 + min(|change| / 3, 1) * 0.24` alpha on `--bullish` / `--bearish`; flat sectors use `hsl(var(--muted) / 0.3)`.

---

## 10. Iconography & Brand Assets

- **Icons**: `lucide-react` exclusively (`shape-rendering: geometricPrecision; flex-shrink: 0; vertical-align: middle`).
  - Sidebar nav & buttons: `16px` (`h-4 w-4`), `strokeWidth={1.75}` (sidebar/toolbar) or `2` (search/page header icons).
  - Compact controls / chevrons / badges: `12–14px` (`h-3`–`h-3.5`).
  - Close buttons: `X` `14px`, `strokeWidth={2.25}`.
- **Brand Mark & Lockups**:
  - `public/logo-light.png` / `public/logo-dark.png` (stacked transparent RGBA `PK AlgoDesk / OPTIONS TERMINAL` lockups; sidebar expanded height `56px`, README width `220px`).
  - `public/favicon.svg`, `favicon.png`, `favicon.ico`, `apple-touch-icon.png`, `pwa-192/512` (rounded orange square `#EB5D24` with white `PK` monogram).
  - Inline `<AlgoDeskMark />` (`src/components/brand/AlgoDeskLogo.tsx`): `currentColor` geometric `P` + `K` stem/leg with `#E65C22` orange diagonal slash.
  - `public/og-image.png`: `1200×630` dark `#0B0D0E` social preview canvas.

---

## 11. Styling Audit & Known Minor Drifts

Only **3** hardcoded hex strings exist across all non-test files in `src/` — extraordinary token discipline. Small noted drifts:

1. **Browser `theme-color` vs CSS primitives**: `THEME_COLORS` in `src/hooks/useTheme.ts` (`index.html`) uses `light: "#F3F4EE"` (close to `--paper-1` `#F4F5F0`) and `dark: "#060809"` (near-black legacy void, noticeably darker than current graphite `--void-0` `#161618`).
2. **Brand logo orange vs UI orange**: `AlgoDeskLogo.tsx` uses `#E65C22` (matching the uploaded logo artwork) while `--orange-500` is `#EE6125` (a slight hue/brightness warmth difference).
3. **Legacy alias `--shadow-ember`**: Still referenced in **25 files** across `src/`, though cleanly aliased to `var(--focus-ring)` in `src/index.css`.
4. **Heading face distinction**: `CardTitle` (`14px` bold `Plus Jakarta Sans`) and `DialogTitle`/`SheetTitle` (`17px` semibold `Inter` via `font-sans`) intentionally differ — keep page/card headings on `Plus Jakarta Sans` and dialog/sheet titles on `Inter` to match native macOS hierarchy.
5. **Pre-paint Theme Hydration**: An inline `<script>` in `index.html` applies `.dark`, `data-palette="cvd"`, `color-scheme`, and `theme-color` before first paint to eliminate light/dark flash (FOUC).

---

## 12. Quick Implementation Checklist (Do / Don't)

- **DO** use semantic tokens (`bg-card`, `text-muted-foreground`, `bg-wash-profit text-bullish`, `chartColors.*`) so Light, Dark, and CVD modes stay automatic.
- **DO** wrap numeric values, prices, Greeks, and clocks in `font-num tabular-nums` and use typographic minus `−` (U+2212) for negative numbers.
- **DO** use `.hairline`, `.hairline-b`, `.hairline-t`, and zebra rows (`.zebra-rows`) instead of heavy 1px borders around every row.
- **DO** reserve `variant="default"` (solid orange) for **one primary action per view**; secondary actions use `bg-control shadow-control`.
- **DO** keep `PageHeader` directly on `bg-window` (never inside a `Card`).
- **DON'T** write raw hex colors (`#22c55e`, `#ef4444`, `#000000`) or Tailwind defaults (`text-green-500`, `text-red-500`) — they break CVD mode and contrast guarantees.
- **DON'T** apply Tailwind opacity modifiers (`/50`) to alpha-embedded tokens (`separator`, `control-track`, `selection-unfocused`, `zebra`).
- **DON'T** forget `word-spacing` when using `Plus Jakarta Sans` at bold weights (`font-display` handles it automatically).
- **DON'T** add `overflow: hidden` ancestors around sticky table headers or `rounded-panel` chrome without verifying scroll focusability.
