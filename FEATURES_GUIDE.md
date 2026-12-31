# PK AlgoDesk | Options Terminal — Complete Page-by-Page Feature Guide

A complete, source-verified inventory of every page, section, control, chart, table, tab, modal/drawer, export, keyboard shortcut, and practical use across **PK AlgoDesk | Options terminal** (global app shell + all **29 registered routes** + the **404 fallback page**).

> [!NOTE]
> Every feature listed below was verified directly against the application source code (`src/lib/routes.ts`, `src/pages/*.tsx`, and all imported components). Every page operates on live broker/exchange feeds via the local proxy or transparently falls back to clearly labelled **Sample data** when offline. Data is for education and research, not investment advice.

---

## Quick Index (All 30 Pages)

| # | Group | Page | Route | Shortcut | Badge | Source |
|---|---|---|---|---|---|---|
| 0 | Shell | Global App Shell, Toolbar, Sidebar, Palette & Alerts | *(All pages)* | `Ctrl/⌘+K`, `/`, `?`, `R`, `Alt+A` | — | [DashboardLayout.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/components/DashboardLayout.tsx) |
| 1 | Markets | Dashboard | `/` | `G D` | — | [Index.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Index.tsx) |
| 2 | Markets | Watchlist | `/watchlist` | — | — | [Watchlist.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Watchlist.tsx) |
| 3 | Markets | Events Calendar | `/events` | — | New | [Events.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Events.tsx) |
| 4 | Chain & OI | Option Chain | `/option-chain` | `G C` | — | [OptionChain.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/OptionChain.tsx) |
| 5 | Chain & OI | OI Analysis | `/oi-analysis` | `G O` | — | [OIAnalysis.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/OIAnalysis.tsx) |
| 6 | Chain & OI | Max Pain & PCR | `/max-pain-pcr` | — | New | [MaxPainPCR.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/MaxPainPCR.tsx) |
| 7 | Chain & OI | F&O Screener | `/screener` | — | New | [Screener.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Screener.tsx) |
| 8 | Chain & OI | Expiry Day (0DTE) | `/expiry-day` | — | New | [ExpiryDay.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/ExpiryDay.tsx) |
| 9 | Chain & OI | Straddles | `/straddles` | — | New | [Straddles.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Straddles.tsx) |
| 10 | Chain & OI | Contract Detail | `/contract/:symbol/:expiry/:strike/:type` | — | Hidden | [Contract.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Contract.tsx) |
| 11 | Volatility | Volatility | `/volatility` | `G V` | New | [Volatility.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Volatility.tsx) |
| 12 | Positioning | Gamma Exposure (GEX) | `/gex` | `G X` | New | [GammaExposure.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/GammaExposure.tsx) |
| 13 | Positioning | Options Flow | `/flow` | `G F` | Beta | [Flow.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Flow.tsx) |
| 14 | Positioning | FII / DII Positioning | `/participants` | — | New | [Participants.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Participants.tsx) |
| 15 | Positioning | Futures & Rollover | `/futures` | — | New | [Futures.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Futures.tsx) |
| 16 | Strategy | Strategy Builder | `/strategy-builder` | `G S` | — | [StrategyBuilder.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/StrategyBuilder.tsx) |
| 17 | Strategy | Strategy Optimizer | `/optimizer` | — | New | [Optimizer.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Optimizer.tsx) |
| 18 | Strategy | Backtester | `/backtest` | — | New | [Backtest.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Backtest.tsx) |
| 19 | Strategy | Calculators | `/calculators` | — | New | [Calculators.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Calculators.tsx) |
| 20 | Trade | 1Cliq Trade | `/one-cliq` | `G T` | Beta | [OneCliq.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/OneCliq.tsx) |
| 21 | Trade | Orders | `/orders` | — | Beta | [Orders.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Orders.tsx) |
| 22 | Portfolio | Position Tracker | `/position-tracker` | `G P` | — | [PositionTracker.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/PositionTracker.tsx) |
| 23 | Portfolio | Paper Trading | `/paper-trading` | — | New | [PaperTrading.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/PaperTrading.tsx) |
| 24 | Portfolio | Trade Journal | `/journal` | — | New | [Journal.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Journal.tsx) |
| 25 | Portfolio | Alerts | `/alerts` | — | New | [Alerts.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Alerts.tsx) |
| 26 | Learn | Learn (NISMExams) | `/learn` | `G L` | New | [Learn.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Learn.tsx) |
| 27 | Learn | Lesson Viewer | `/learn/:slug` | — | Hidden | [LearnLesson.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/LearnLesson.tsx) |
| 28 | Learn | About Terminal (Ecosystem) | `/ecosystem` | — | Hidden | [Ecosystem.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Ecosystem.tsx) |
| 29 | Settings | Broker Settings | `/broker-settings` | — | — | [BrokerSettings.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/BrokerSettings.tsx) |
| 30 | Fallback | Not Found (404) | `*` | — | — | [NotFound.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/NotFound.tsx) |

---

## 0. Global App Shell (Present Across Every Page)

The persistent frame around every route provides navigation, live market status, global search, background recording, alerts, theme/accessibility controls, and keyboard shortcuts.

### Sidebar Navigation (`src/components/AppSidebar.tsx`)
- **Brand Header**: Theme-aware `PK AlgoDesk | Options terminal` lockup when expanded; compact `PK` monogram mark when collapsed. Links to `/`.
- **Collapsible Grouped Nav**: All 9 groups (`Markets`, `Chain & OI`, `Volatility`, `Positioning`, `Strategy`, `Trade`, `Portfolio`, `Learn`, `Settings`). Shows shortcut hints on hover/active (`xl+`).
- **Auto-expiring Badges**: `New` badges automatically clear once you visit the route (persisted in `mc-nav-seen-v1`). `Beta` badges stay visible as status markers.
- **Theme Switcher**: 3-way segmented control (**Light** / **System** / **Dark**); single toggle icon when collapsed.
- **Colour-blind Palette Toggle (`PaletteToggle.tsx`)**: Switches global profit/loss hues between **green/red** and **blue/orange** (`data-palette="cvd"`).
- **Keyboard Hint Footer**: Reminds users of `?` (shortcuts) and `Ctrl K` / `⌘K` (search).
- **Use**: Fast switching between all terminal tools with accessibility, theme, and mobile drawer support.

### Unified Top Toolbar (`src/components/DashboardLayout.tsx`)
- **Sidebar Toggle & Mobile Logo**: Collapses/expands sidebar rail; shows brand mark on mobile.
- **Dynamic Scroll Title**: Fades in the current page title + market session + feed status once the page's own header scrolls out of view (never duplicates titles).
- **Market Session & Feed Status Pill (Popover)**: Shows dot + session (`Pre-open` / `Open` / `Closing` / `Closed` / `Holiday` / `Weekend`) + `Live` / `Offline`. Clicking opens detailed status for **Proxy**, **Data feed**, **Broker API keys**, **Kotak Session**, **Source**, **Last refresh** (IST), and quick action button to `/broker-settings`.
- **NIFTY Expiry Countdown**: Displays nearest NIFTY expiry DTE (refreshes every 60 s); tooltip shows expiry type, date, and `15:30 IST`.
- **Refresh Button (`R`)**: Invalidates all live-market query keys (yields to page-level `R` handlers like Option Chain and OI Analysis).
- **Alerts Bell (`Alt+A`)**: Opens the quick `AlertSystem` slide-over drawer.
- **Search Trigger (`Ctrl+K` / `⌘K` / `/`)**: Opens the Spotlight-style `CommandPalette` (chunk preloaded on hover/focus).
- **Live IST Clock**: Updates every second (`2xl+`).
- **Use**: Always-visible session awareness, feed verification, quick refresh, alerts access, and search from any page.

### Spotlight Command Palette (`src/components/CommandPalette.tsx`)
- Fuzzy-ranked launcher (`cmdk`) with instant `Enter` selection across:
  - All visible **Routes** (grouped by category with `New`/`Beta` badges and shortcuts)
  - **Indices** (`NIFTY`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY` with live LTP & trend arrow → opens `/option-chain?symbol=…`)
  - **All F&O Stocks** (opens `/option-chain?symbol=…`)
  - **Actions**: `Star on GitHub` and `Keyboard shortcuts` (`?`).
- **Use**: Fastest keyboard-first way to jump to any page or option chain without using the mouse.

### Global Data-Provenance Banner (`src/components/SampleBanner.tsx`)
- Sticky 32 px bar beneath the toolbar (hidden when proxy is reachable):
  - **Offline (`cached`)**: Shows device-offline badge + last live IST timestamp.
  - **Demo mode (`sample`)**: Shown when `VITE_DATA_MODE=sample`.
  - **Proxy offline (`sample`)**: Shows retry countdown + **`Start proxy` popover** with `PROXY_BASE`, terminal commands (`npm run proxy`, `npm run dev`), and **`Check again now`** button.
- **Use**: Single source of truth ensuring sample or stale data is never mistaken for live quotes.

### Bottom Status Footer (`src/components/StatusFooter.tsx`)
- Shows live feed dot (`Feed live` / `Sample mode` / `Proxy offline · sample data` / `Connecting…` / `Feed offline`), IndexedDB **Snapshot Recording Status** (`Recording · N snapshots` / `N snapshots saved` / `Not recording`), educational disclaimer, shortcut hints, minute-resolution IST clock, and GitHub link.
- **Use**: Compact continuous telemetry on feed health and background snapshot recording.

### Background Services & Quick Alerts Drawer (`src/components/AlertSystem.tsx`, `AlertSheet.tsx`)
- **Snapshot Recorder (`useSnapshotRecorder`)**: Lazily mounted only when the proxy is online; records `NIFTY`, `BANKNIFTY`, and `SENSEX` chains into IndexedDB during market hours so flow, OI replay, IV, and PCR history accrue automatically on any page.
- **Always-On Alert Runner (`useAlertEngine`)**: Evaluates enabled alert rules in the background against live feeds (never triggers on sample data).
- **Quick Alert Sheet (slide-over drawer)**:
  - Global **Sound** and **Browser notifications** switches + active feed coverage badges.
  - **Rules tab**: Compact rule list with enable/pause, delete, and inline **New rule** editor supporting all 15 rule types.
  - **Ideas tab**: One-click library of 14 template alert rules for any underlying.
  - **Log tab**: Last 30 triggers with IST timestamps and 2-step **Clear log**.
  - Link to full `/alerts` manager.
- **Use**: Manage alerts and monitor live conditions without leaving your current workspace.

### Global Keyboard Shortcuts (`src/hooks/useKeyboardShortcuts.ts`)
- **Navigation (`g` then letter, 1.2 s chord window)**: `g d` Dashboard · `g c` Option Chain · `g o` OI Analysis · `g v` Volatility · `g x` Gamma Exposure · `g f` Options Flow · `g s` Strategy Builder · `g t` 1Cliq Trade · `g p` Position Tracker · `g l` Learn.
- **General**: `/` or `Ctrl/⌘+K` Search · `R` Refresh live data · `?` Keyboard shortcuts modal · `Esc` Close dialogs/panels.
- **Tools**: `Alt+A` Open alerts drawer · `Shift+G` Toggle Greeks columns (Option Chain).
- *(All ignored while typing in inputs, textareas, selects, comboboxes, or open dialogs.)*

### Data Provenance Badges
- **DataSourcesBar** (`src/components/dashboard/DataSourcesBar.tsx`): Header popover showing status of 5 core feeds (Kotak Neo or Dhan mode).
- **DataStatus / DataState** (`src/components/dashboard/DataState.tsx`): Standardized `Live`, `Delayed`, `Saved`, `Sample data`, `Derived`, `Market closed`, and `Error` badges with IST tooltips.
- **SourceBadge** (`src/components/option-chain/SourceBadge.tsx`): Chain-level provenance chip with timestamp and fallback reason tooltip.

---

## Markets

### 1. Dashboard — `/`
**Source**: [src/pages/Index.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Index.tsx) · **Shortcut**: `G D`

The main market overview hub combining indices, daily brief, positioning, volatility, expiries, movers, breadth, and sectors in a fully customizable multi-workspace layout.

- **Page Header & Chrome**:
  - **DataSourcesBar**: Popover showing live/partial/offline status of Kotak Neo API & Session (or Dhan API & WebSocket), Indices Feed, NSE Equities & F&O, and India VIX.
  - **LayoutCustomizer**: Multi-workspace manager (up to **8 workspaces** saved in `pk_dash_workspaces_v1`, create/rename/delete, JSON **Export** / **Copy JSON** / **Import** up to 200 KB); **4 one-click Trader Presets** (`Scalper`, `Writer`, `Swing`, `Expiry`); **Density toggle** (`Comfortable` / `Compact`); drag-free **Sections organizer** (visibility switch + Move up/down for all 12 sections + `Reset`); `Market context line` toggle; `Take the tour` button.
  - **OnboardingTour** *(until completed/skipped)*: 5-step inline guided tour introducing Dashboard, Option Chain, Strategy Builder, Paper Trading, and Learn.
  - **WelcomeBanner**: Dismissible 1-line context bar showing session status, clickable `NIFTY` & `SENSEX` expiry dates, and India VIX regime.
  - **QuickTradeActions**: Scrollable pill bar linking to Option Chain, OI Analysis, Strategy Builder, Expiry Day, Screener, and Watchlist.
  - *Use*: Personalize the entire home terminal for your trading style (scalping, selling, swing, expiry day) and jump straight to core workflows.

- **12 Configurable Dashboard Sections** *(each isolated in a `WidgetBoundary` with Retry)*:
  1. **Indices (`IndexCards.tsx`)**: 4 index cards (`NIFTY`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY`) with spot LTP, change/% pill, intraday sparkline with prev-close baseline, day-range meter, and OHLC/Prev Cl. Plus **India VIX** tile (inverted colour coding) and **GIFT Nifty** tile (when live, with implied NIFTY gap). *Use*: Instant spot, intraday trend, range position, and pre-open gap check.
  2. **Daily market brief (`DailyBrief.tsx`)**: Auto-generated headline sentence + up to 7 linked cards (**Opening gap**, **India VIX**, **NIFTY PCR**, **Max pain shift**, **FII index futures**, **OI walls**, **Events today**). *Use*: Plain-English morning briefing linking directly to each deep-dive page.
  3. **Key market metrics (`KeyMetrics.tsx`)**: 6 KPI cards (**NIFTY PCR** with gauge, **India VIX**, **Advance / decline** bar, **NIFTY max pain**, **BNF max pain**, **F&O volume**). *Use*: Scannable 6-tile market pulse.
  4. **Positioning (`FeatureCards.tsx`)**: 4 summary cards — **GammaLevelsCard** (NIFTY call/put walls, abs. gamma, flip, max pain, regime), **PremiumTideCard** (NIFTY 5-min cumulative calls/puts net tide), **FiiLongCard** (FII index futures long % dial + 20-day sparkline), **IVRankPairCard** (NIFTY & BANKNIFTY 1-year IV rank meters). *Use*: Dealer gamma, options flow, institutional tilt, and vol regime side by side.
  5. **Expected move (`ExpectedMoveWidget.tsx`)**: 3 cards (`NIFTY`, `BANKNIFTY`, `SENSEX`) showing `IV 1σ`, `Straddle ×0.85`, `ATM IV`, and visual `2σ / 1σ / straddle` range bars. *Use*: Gauge market-implied trading ranges for major weekly/monthly expiries.
  6. **Expiries (`GiftNiftyExpiry.tsx`)**: Split tables for **Index expiries** (`NIFTY`, `SENSEX`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY`, `BANKEX` with lot size, type, DTE) and **MCX futures** (`CRUDEOIL`, `NATURALGAS`, `GOLD`, `SILVER`). *Use*: Track upcoming expiry dates, lot sizes, and urgent countdowns.
  7. **Top movers (`TopMovers.tsx`)**: Side-by-side **Top 5 gainers** and **Top 5 losers** among F&O stocks with LTP, `%` pill, 3M sparkline, and volume. *Use*: Spot intraday momentum/mean-reversion candidates.
  8. **Index performance and VIX (`FuturesVIX.tsx`)**: Centered diverging horizontal bar chart of index day changes alongside an **India VIX** area chart with change, day low, and day high. *Use*: Compare relative index strength against multi-month volatility trend.
  9. **IV rank scanner (`IVRankWidget.tsx`)**: Scans `NIFTY`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY`, `SENSEX` showing IV range bar, `IVR`, `IV`, `IVP`, `HV20`, and `VRP`. *Use*: Find indices with cheap vs expensive volatility at a glance.
  10. **Sector performance (`SectorHeatmap.tsx`)**: Colour-intensity heatmap across all 14 F&O sectors showing Best/Worst, signed `%`, and stock count. Clicking drills into `/watchlist?sector=…&sort=changePercent:desc`. *Use*: Spot sector rotation and inspect constituents.
  11. **Most active F&O (`MostActiveFnO.tsx`)**: Top 10 F&O stocks by volume with LTP, `%`, volume, OI, OI change, and **Buildup** badge (`LB`/`SB`/`SC`/`LU`). *Use*: Find liquid names with fresh institutional positioning.
  12. **Market breadth (`MarketBreadth.tsx`)**: 4 cards — composite **Breadth score** (0–100), **Advance / decline** split bar & ratio, **VIX regime** note, and **F&O breadth** (stocks & sectors up/down). *Use*: Check whether index moves are broad-based or narrow.

- **Bottom Strip (`NeedsLiveStrip.tsx`)**: Lists any sections/fields currently waiting on live proxy data with a `Start proxy` helper popover.

---

### 2. Watchlist — `/watchlist`
**Source**: [src/pages/Watchlist.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Watchlist.tsx)

Multi-list F&O stock and index tracker persisted in `mc_watchlist_v1` (up to **12 lists**, **300 symbols per list**, cross-tab synced). Defaults include **My watchlist** (15 symbols) and **All F&O Stocks (219)**.

- **Header & Add Symbol Toolbar**: Live `DataStatus` chip, substring filter box, **Add symbol form** with `<datalist>` autocomplete, ticker-rename notice, duplicate/limit checks, and fuzzy **"Did you mean"** suggestions for unknown tickers. *Use*: Quickly build and filter custom lists.
- **Contextual Banners**: Mixed/all-sample quote warning with `Retry` & `Start proxy`; full-error banner; dismissible **Sector filter banner** (when navigated from Dashboard Sector Heatmap). *Use*: Stay aware of quote provenance and active sector filters.
- **List Tabs & Actions Menu (`ListTabs`)**: Keyboard-navigable segmented tabs (`ArrowLeft`/`ArrowRight`), **`New list` popover**, and `...` menu (**Rename**, **Sort list A–Z**, **Load all F&O stocks (219)**, **Delete list**). *Use*: Organize watchlists by theme, sector, or strategy.
- **Main Quotes Table (`md+`) / Card List (`<md`)**:
  - 11-column sortable desktop table: Star toggle, **Symbol** (with `Ban` / `Near ban %` / `Index` / `Sample` badges; links to Option Chain), **LTP** (with 800 ms green/red tick flash), **Change**, **Chg %** (`PctChip`), **Day range** (`RangeBar`), **Volume**, **OI**, **OI chg**, **3M sparkline** (`MiniChart`), and **Actions** (slide-over **StockChart** sheet, Option Chain link, Remove).
  - Footer summarizes shown/quoted counts, advances/declines, and average `%`.
  - Mobile uses a sort dropdown (`My order`, `Top gainers`, `Top losers`, `Symbol A–Z`, `Volume`, `Open interest`) and stacked cards.
  - *Use*: Real-time price/OI tracking, F&O ban awareness, day-range visualization, and one-click chart/chain launch.

---

### 3. Events Calendar — `/events`
**Source**: [src/pages/Events.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Events.tsx) · **Badge**: New

Market-moving catalyst calendar covering corporate results, corporate actions, India macro (RBI, Budget, CPI, GDP), global macro (FOMC, US CPI), F&O expiries, and market holidays in IST, paired with historical earnings volatility statistics.

- **Header, Provenance Badges & Controls**: 3 tooltip badges (**Results: NSE / sample**, **Macro dates: verify**, **Expiries & holidays**), Month stepper (`‹`, `Today`, `›`), and **Month / List** view toggle (URL-synced). *Use*: Navigate months and track date reliability.
- **Highlights Strip (`EventHighlights.tsx`)**: 3 cards — **Today** (session status + up to 4 events), **This week** (counts by type + high-impact chips), and **Next high-impact event** (day countdown). *Use*: Instant awareness of near-term catalysts.
- **Filters Bar (`EventFilters.tsx`)**: 6 coloured event-type toggle chips with counts (`Results`, `Corporate actions`, `India macro`, `Global macro`, `Expiries`, `Holidays & sessions`), **Symbol picker** (indices + F&O stocks), **`F&O stocks only`** switch (default ON), **`High impact only`** switch, `Reset`, and coverage warnings. *Use*: Focus solely on catalysts affecting your traded symbols.
- **Main Calendar Panel**:
  - **Month view (`MonthView.tsx`)**: Monday-first 7-column grid (arrow-key navigable) with weekend/holiday shading, high-impact dots, event chips (hatched when sample-dated), and selected-day side panel.
  - **List view (`EventList.tsx`)**: Chronological day-grouped event cards with IST time, badges (`High impact`, `Sample date`, `Provisional`, `Verify date`), and **deep-link buttons** straight to spanning-expiry option chains and straddles.
  - *Use*: Plan event-driven option trades and avoid surprise expiry/holiday shifts.
- **Results: Implied vs Realised Move Panel (`ResultsMovePanel.tsx`)**:
  - Left: **Upcoming F&O results table** (`Date`, `Stock`, `Overpriced %`, `Implied ±%`, `Realised ±%`, `Straddle P&L`, deep links, on-demand **`Load history`** button for NSE bhavcopy, `Show all` toggle).
  - Right: **Selected Stock Detail** — 4 KPI tiles (**Straddle overpriced %**, **Avg implied**, **Avg realised**, **Long straddle P&L**), grouped bar chart comparing variance-isolated implied move vs realised move, and historical earnings observations table.
  - *Use*: Evaluate whether earnings straddles historically overprice or underprice stock moves before selling/buying event volatility.

---

## Chain & OI

### 4. Option Chain — `/option-chain`
**Source**: [src/pages/OptionChain.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/OptionChain.tsx) · **Shortcut**: `G C`

The core symmetric Calls | Strike | Puts analytics and trade-staging terminal for all NSE/BSE indices and F&O stocks. Canonicalizes renamed tickers (`ZOMATO → ETERNAL`, `ADANITRANS → ADANIENSOL`, `TATAMOTORS → TMPV`) and offers fuzzy typo recovery.

- **Toolbar (`ChainToolbar.tsx`)**:
  - **SymbolSearch**: Searchable popover across 14 categorized groups (NSE/BSE indices + F&O sectors).
  - **View Mode**: `By expiry` vs `By strike`.
  - **Quick Action Icons**: Refresh (`R`), Centre on ATM (`G`), Inline **Price chart** toggle, **Download CSV** (41 columns), **Download expiry snapshot CSV** popover, **Keyboard shortcuts** popover, **Strike Inspector** toggle (`lg+`), and **Basket** button with live leg count.
  - **Row 2 (`By expiry` only)**: First 6 **Expiry pills** + `More…` dropdown, **Strike Range** (`±10`, `±15`, `±20`, `±30`, `All`), and **Delta view** switch (highlights nearest `16Δ` / `30Δ` strikes).
  - **Column Picker (`ColumnPicker.tsx`)**: 5 saved presets (**Classic**, **Compact**, **Basic**, **Greeks**, **Liquidity**) + **19 individual toggles** across OI & volume (`Buildup`, `Volume`, `OI chg`, `OI`, `OI bar`), Price (`Bid`, `Ask`, `IV`, `LTP`), Greeks (`Δ`, `Γ`, `Θ`, `ν`, `ρ`), Probability (`P.Touch`, `P.ITM`), and Liquidity (`Prem ₹`, `Liq` 1–5 dot meter, `Sprd %`).
  - *Use*: Customize table density for scalping, Greeks, or liquidity analysis and export full CSV snapshots.
- **Inline Price Chart (`StockChart.tsx`, collapsible)**: `lightweight-charts` candlestick/line (`1W`/`1M`/`3M`/`6M`/`1Y`) + volume histogram overlaid with **Max pain**, **Call wall**, **Put wall**, **Gamma flip**, and **±1σ / ±2σ expected-move cone**. *Use*: See spot price action directly against options-implied walls and expected range.
- **Summary Bar (`ChainSummaryBar.tsx`)**: `SourceBadge`, DTE, `Derived IV / Greeks` badge, **6 primary stats** (`Spot`, `ATM IV`, `PCR (OI)`, `Max pain`, `Straddle`, `Exp. move`), and expandable **`More stats`** row (`Synthetic fut`, `CE/PE OI`, `Max OI`, `Gamma levels`, `OI build-up counts`, `Lot size`). *Use*: Read market regime and key levels above the chain.
- **Volume Spikes Strip**: Up to 12 clickable strike pills where volume `> 3×` average OI (jumps and centers that row). *Use*: Spot unusual strike activity instantly.
- **Main Option Chain Table (`ChainTable.tsx`)**:
  - Sticky opaque headers/footers with totals and centered `PCR` badge; spot divider row; ITM shading, `ATM`, `MP` (Max pain), `MAX` OI/Vol, `CW`/`PW`/`AG`/`FLIP` gamma badges, `16Δ`/`30Δ` tags, dual OI + ΔOI bars, `BuildupBadge` (`LB`/`SB`/`SC`/`LU`), dotted underlines for locally derived Black-76 values, and flanking **`B` / `S` quick trade buttons** (1 lot to basket).
  - **Right-click Context Menu**: Buy/Sell CE or PE, **Long/Short straddle**, **Long/Short ±1σ strangle**, **Short iron fly**, **Set alert…**, **Open contract** (or opposite leg), and **View in OI Analysis**.
  - *Use*: Symmetrical call/put analysis and rapid multi-leg strategy staging.
- **Strike Inspector (`StrikeInspector.tsx`, sticky right aside)**: Side-by-side CE vs PE table of 14 quote/Greek/probability fields plus `Buy`/`Sell`, `Contract`, `Alert…`, and `View in OI Analysis` buttons. *Use*: Inspect all metrics for one strike without cluttering the main table.
- **By-Strike View (`ByStrikeView.tsx`)**: Horizontal strike chip strip comparing up to **6 expiries** side-by-side (`OI`, `OI chg`, `IV`, `Δ`, `Θ`, `LTP`) + **IV Term Structure line chart** (`ATM IV`, `CE IV`, `PE IV`). *Use*: Evaluate calendar/diagonal spreads, rolls, and event-risk backwardation.
- **Drawers & Modals**:
  - **Basket Drawer (`BasketDrawer.tsx`)**: Persisted multi-underlying basket (`mc_basket_v1`) with side-flip, lot stepper (1–500), net premium, and hand-off buttons (**Open in builder**, **Add to current strategy**, **Paper trade**, `Clear basket`).
  - **Strike Alert Dialog (`StrikeAlertDialog.tsx`)**: Create/delete alerts for LTP (`≥/≤`), IV%, or OI change synced to `/alerts`.
- **Page-specific Keyboard Shortcuts (`By expiry`)**: `R` refresh · `J`/`↓` down · `K`/`↑` up · `←`/`→` switch CE/PE · `A` buy CE · `Shift+A` buy PE · `B` buy focused side · `S` sell focused side · `G` centre on ATM · `Esc` clear focus.

---

### 5. OI Analysis — `/oi-analysis`
**Source**: [src/pages/OIAnalysis.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/OIAnalysis.tsx) · **Shortcut**: `G O`

Deep open-interest workbench spanning static walls, ATM zone shifts, intraday flow, buildup quadrants, multi-expiry overlays, and recorded-session replay.

- **Header & Controls**: `SourceBadge`, spot, max pain, PCR signal badge, `SymbolSearch`, Refresh (`R`), link to Max Pain & PCR, shortcuts popover (`R`, `[` prev expiry, `]` next expiry), `ExpiryPills` (max 8), and dismissible `?strike=` highlight chip. *Use*: Quickly switch symbols/expiries and highlight specific strikes from deep links.
- **Top Summary Strip (8 `StatTile`s)**: `Max pain`, `PCR (OI)`, `Expected move`, `Dominant buildup`, `Call OI`, `Put OI`, `Call OI change`, `Put OI change`. *Use*: Immediate positioning snapshot.
- **ATM Zone Card**: `±2` vs `±5` strikes toggle, 6 KPI tiles (`Zone PCR`, `PCR change`, `Call/Put OI`, `Call/Put OI chg`), and focused table with clickable contract links. *Use*: Measure near-the-money institutional shifts without far-OTM noise.
- **OI Heatmap & Support/Resistance Row**:
  - **OIHeatmap**: Red/green intensity grid (`ATM ± 12` or `Show all`) with focusable exact-value tooltips.
  - **SupportResistance**: Ranked call resistance & put support walls with intraday **shift arrows** vs previous snapshot, strength meters, and **one-click Strategy Builder hand-offs** (bear call spread / bull put spread at the wall).
  - *Use*: Locate structural walls, spot wall migration, and stage credit spreads directly from walls.
- **Intraday OI Section (`OIFlowCharts.tsx`, `OITimeSeries.tsx`)**: Uses recorded IndexedDB snapshots (or labelled sample session) for: (1) **Cumulative Call vs Put OI Change** vs spot, (2) **OI Change in ATM ±5 / ±10**, and (3) **Strike OI / OI Change Through the Day** (multi-select up to **6 strikes** simultaneously). *Use*: Follow real-time writing vs unwinding pressure throughout the session.
- **11 Analysis Tabs (URL-synced `?tab=`)**:
  1. `OI by strike` — Grouped CE/PE OI bar chart with ATM, max pain, and highlighted strike lines.
  2. `OI change` — Today's ΔOI bars (faded when unwinding).
  3. `Buildup` — Top 12 most active strikes with CE/PE buildup labels, OI chg, and premium chg.
  4. `Quadrant` — Bubble scatter plot (`Premium chg %` vs `OI chg %`, filter `Both`/`Calls`/`Puts`, outlier clipping at p95) showing `LB`, `SB`, `SC`, `LU`.
  5. `Writer delta` — Net/CE/PE `−OI × delta` in lots across strikes.
  6. `Strike PCR` — Per-strike put/call OI ratio bars with `1.0` reference.
  7. `PCR` — Detailed `PCRSuite` (volume, ΔOI, premium, multi-expiry).
  8. `Multi-expiry` — Overlay primary + up to 2 extra expiries (OI or ΔOI toggle) plus **Writing & Unwinding Near ATM** signal cards.
  9. `Replay` — Play/pause (`450 ms`), scrub slider, **At time T** vs **T1 vs T2 diff** modes, day selector, KPIs, OI/ΔOI bar charts, full-day walls/max-pain drift chart, and **CSV snapshot export**.
  10. `IV smile` — Call, Put, and Average IV lines by strike.
  11. `Top strikes` — Top 5 Call OI (resistance) & Top 5 Put OI (support) tables with contract links.
  - *Use*: Complete diagnostic toolkit from static distribution to full intraday replay.
- **Bottom Volatility & PCR Context (`IVPercentileGauge.tsx`)**: IV Percentile gauge (`ATM IV`, `IV rank`, `Skew position`, `RR25`), OTM composite **IV Smile** chart, and **PCR** band meter. *Use*: Frame OI positioning within volatility richness and skew.

---

### 6. Max Pain & PCR — `/max-pain-pcr`
**Source**: [src/pages/MaxPainPCR.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/MaxPainPCR.tsx) · **Badge**: New

Dedicated expiry-pin and sentiment view combining payout curves, cross-expiry PCR tables, intraday sentiment flow, and 60-day history.

- **Header & Expiry Picker**: `SourceBadge`, spot, max pain, `SymbolSearch`, Refresh, link to OI Analysis, and `ExpiryPills` (max 8, arrow-key navigable). *Use*: Focus on any expiry's payout magnet and sentiment.
- **Max Pain Payout Curve (`MaxPainCurve.tsx`)**: 4 KPI tiles (`Max pain`, `Distance from spot`, `Payout at max pain`, `Payout at spot`), stacked Call/Put writer payout area + Total payout line chart (`±10%` of spot), and **`Open optimizer with target = max pain`** button. *Use*: Visualize writer settlement liability and jump straight into Optimizer targeting max pain.
- **Cross-Expiry Grid (2-col)**:
  - **Max Pain Across Expiries (`MaxPainTable.tsx`)**: Clickable rows showing `Max pain`, `Distance`, `%`, `EM ±`, `× EM` (highlights when ≤0.5× EM), and `PCR`.
  - **Put-Call Ratio Suite (`PCRSuite.tsx`)**: Hero `PCR (OI)` + signal gauge, 4 tiles (`Volume PCR`, `ΔOI PCR`, `Premium PCR`, `Put/Call OI`), and multi-expiry PCR table (+ `"All listed"` combined row).
  - *Use*: Compare pin realism and sentiment across every listed weekly/monthly expiry.
- **Intraday PCR vs Spot (`IntradayPCR`)**: 4 KPIs (`PCR now`, `First snapshot`, `Change`, `Volume PCR now`) and dual-axis chart of `PCR (OI)`, `PCR (volume)`, and `Spot` with shaded signal zones. *Use*: Spot intraday price/sentiment divergence.
- **Historical 60-Day Cards (2-col)**: **PCR History (60 days)** with percentile rank, `p10–p90` band, extreme-zone warnings; **Max Pain Drift (daily)** step chart vs closing spot. *Use*: Put today's PCR and max pain in multi-week historical context.

---

### 7. F&O Screener — `/screener`
**Source**: [src/pages/Screener.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Screener.tsx) · **Badge**: New

Universe-wide F&O scanner with background rotating scanning, 9 presets, custom numeric rule builder, buildup quadrant, ban tracker, rollover monitor, and big-money activity.

- **Header & Scan Progress (`ScanProgress.tsx`)**: Universe `SourceBadge`, `MWPL`/`OI spurts` feed badges, live progress bar (fresh vs scanned vs total), active fetch readout, **Pause/Resume**, and **Reset cache** buttons (prioritizes top 50 visible rows). *Use*: Monitor coverage and control background scanning load.
- **Near-Ban Alert Banner** *(conditional)*: Warns when non-banned stocks reach `≥85%` MWPL (ban starts at 95%) with **View ban list** button.
- **4 Clickable KPI Tiles**: `Long buildup`, `Short buildup`, `In ban`, `Near ban ≥80%` — act as instant filter/tab toggles.
- **Preset Bar & Filter Builder** *(on `Screener` and `Buildup quadrant` tabs)*:
  - **9 Presets** with live counts: `All`, `Long buildup`, `Short buildup`, `Short covering`, `Long unwinding`, `IV crush candidates` (`IV/HV ≥ 1.3`), `Cheap vol` (`IV < HV`), `Near ban ≥80% MWPL`, `Volume spike 3×`.
  - **Toolbar**: Search (`symbol or sector`), **Sector multi-select**, **Instrument type** (`Stocks + indices` / `Stocks` / `Indices`), **Ban filter** (`Include` / `Hide` / `Only ban`), match counter, `Clear all`, and **23-column CSV export**.
  - **Buildup Chips**: Multi-toggle `Long buildup`, `Short buildup`, `Short covering`, `Long unwinding`, `Neutral`.
  - **Dynamic Numeric Rule Builder**: Add unlimited custom rules across **13 metrics** (`Price chg %`, `Fut OI %`, `ATM IV`, `IVP`, `HV20`, `IV÷HV`, `PCR`, `Vol ×5d`, `MWPL %`, `Basis %`, `Carry %`, `Rollover %`, `Price ₹`) with `>`, `≥`, `<`, `≤`, or `between`.
  - *Use*: Slice the entire F&O universe down to exact trade setups and export results.
- **5 Tabs (URL-synced `?tab=`)**:
  1. **Screener (`ScreenerTable.tsx`)**: 13-column sortable table (sticky `Symbol`, `LTP`, `Chg %`, `Fut OI %`, `Buildup`, `ATM IV`, `IVP`, `IV/HV`, `PCR`, `Vol ×5d`, `MWPL` meter, `Carry`, `Rollover`), paginated 50 rows (`Show N more`). Row `...` menu links to Option Chain, Strategy Builder, Optimizer, or opens **`SuggestionDialog`** (auto-proposes iron condor / ATM straddle / bull call spread / bear put spread priced from chain with one-click builder hand-off).
  2. **Buildup quadrant (`BuildupQuadrant.tsx`)**: Filtered scatter plot (`Price chg %` vs `OI chg %`, p97 clipped, clickable dots → Option Chain) + 4 Top-5 sidebar cards.
  3. **Ban list & MWPL (`BanListPanel.tsx`)**: Danger banner, **In ban today** table (`In ban since`, next-session outlook), **Near ban ≥80%** table (`Limit next day`), and **Ban calendar** (likely entries/exits + last 10 observed days).
  4. **Rollover & basis (`RolloverPanel.tsx`)**: 4 KPIs (`Stock futures expiry`, `Median rollover`, `Median carry`, `Futures at discount`), sort toggle (`Rollover`/`Carry`/`Basis`), top 40 table.
  5. **Big Money (`BigMoneyPanel.tsx`)**: **Block / Bulk deals** toggle with top-6 net-value chips & top-30 deals table, plus **Futures OI jumps > 10%** list (top 20).

---

### 8. Expiry Day (0DTE) — `/expiry-day`
**Source**: [src/pages/ExpiryDay.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/ExpiryDay.tsx) · **Badge**: New

0DTE command centre focused on live straddle decay, theory attribution, multi-strike/expiry comparison, lottery OTM screening, OI walls, and expiry-day rules.

- **Header & Contract Bar**: `ModeBadge` + pulsing **Recording** pill, **`Sample session` switch**, Index toggle (`NIFTY`, `SENSEX`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY`, `BANKEX` with today-expiry dot), and Expiry dropdown (next 4). *Use*: Switch instantly between expiring indices or replay a simulated session.
- **Countdown Banner (`ExpiryCountdown.tsx`)**: 1-second IST countdown (`HH:MM:SS` on expiry day / `Settled` after 15:30), holiday-shift badge, session progress bar highlighting the **15:00–15:30 VWAP settlement window**. *Use*: Track exact time left and averaging window status.
- **Key Numbers Strip (8 KPIs + 2 toggles)**: **Floating ATM / Fixed K₀** and **₹/unit / ₹/lot** toggles; KPIs for `Spot`, `Straddle now`, `Decayed today %`, `Theta / min`, `VWAP / TWAP`, `Next 15 min` decay, `Expected move`, and `Max pain`. *Use*: Manage live short/long straddles with real-time theta burn.
- **Primary ATM Straddle Chart (`StraddleChart.tsx`)**: Combined premium, running VWAP/TWAP, constant-IV Black-76 decay curve, open line, synced **SpotSparkline**, and deep link to `/straddles`. *Use*: Spot whether premium is trading rich or cheap to theory and VWAP.
- **6 Tabs (URL-synced `?tab=`)**:
  1. **Decay vs theory**: Fixed K₀ chart comparing market straddle vs constant-IV actual-spot vs pure time decay; **P&L attribution** (`Time decay`, `Spot move`, `IV change`); model decay schedule table.
  2. **Multi-straddle**: Compare up to **4 combinations** (persisted per symbol; default ATM near, ±2 strangle near, ATM next expiry), scale (`₹` / `% of start`), unit (`/unit` / `/lot`), add form, chart, and summary table.
  3. **Hero-zero**: High-risk far-OTM lottery screener (`All`/`Calls`/`Puts`, under `₹5`/`₹10`/`₹20`, sort by `% gain`/`Volume`/`Γ per ₹`/`POP`), top 15 contracts with **Add to basket** and contract links.
  4. **OI walls & flow**: Call/put walls + max pain + PCR tiles, `±10` strike bar chart, top-3 walls, **max-pain/wall drift chart**, and **Biggest interval prints** table.
  5. **NIFTY vs SENSEX**: 11-row side-by-side comparison of nearest Tuesday `NIFTY` vs Thursday `SENSEX` weekly pricing and implied moves.
  6. **Rules**: 4 expiry-day checklists with **live ₹ worked examples for 1 lot**: extra 2% ELM on short index options, no calendar-spread benefit, 30-min settlement averaging, and ITM exercise STT vs selling before 15:30.

---

### 9. Straddles — `/straddles`
**Source**: [src/pages/Straddles.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Straddles.tsx) · **Badge**: New

Combined straddle and strangle charting suite for any F&O symbol — intraday snapshots and multi-week NSE bhavcopy closes.

- **Header & Controls (`StraddleControls.tsx`, `OpenInBuilder.tsx`)**: `ModeBadge`, `Recording` pill, `Sample session` switch, **`Open in builder` dropdown** (Sell/Buy in Strategy Builder, Add short/long pair to basket), `SymbolSearch`, Expiry dropdown (next 6), and **Strike mode** (`ATM (rolling)` / `Fixed strike` / `Custom CE/PE` with quick `±1`/`±2`/`±3` strangle buttons). *Use*: Inspect any symmetric or asymmetric pair and push legs straight into Strategy Builder or Basket.
- **Key Numbers Strip (8 KPIs + `₹/unit` / `₹/lot` toggle)**: `Spot`, `Premium now`, `Since open` (seller-coloured), `Premium VWAP/TWAP`, `Day range`, `Breakevens`, `CE share` (strangles) / `Implied move` (straddles), and `Straddle IV`. *Use*: At-a-glance balance, breakevens, and decay.
- **Intraday Tab** (4 charts):
  1. **Main Straddle Chart** (`StraddleChart` + synced `SpotSparkline`).
  2. **CE and PE legs** (`LegsChart`): `CE`, `PE`, and `CE − PE` KPIs + dual-line leg chart.
  3. **Straddle vs spot** (`PremiumVsSpotChart`): Overlay scatter snapshots (darkening through the session) against the dashed expiry V-payoff line.
  4. **Multi-strike comparison** (`MultiStrikeChart`): `±1`/`±2`/`±3` strikes, `₹` vs `% of start`, multi-line chart + summary table.
- **Daily · bhavcopy Tab (`DailyStraddleView.tsx`)**: `10D`/`20D`/`40D` toggle, stacked CE + PE closing bar chart, synced underlying close sparkline, and reverse-chronological daily history table (`Date`, `Underlying`, `Strikes`, `CE`, `PE`, `Combined`, `Change`, `Implied move`). *Use*: Analyze multi-week straddle decay from official EOD files without needing intraday recording.

---

### 10. Contract Detail — `/contract/:symbol/:expiry/:strike/:type`
**Source**: [src/pages/Contract.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Contract.tsx) · **Hidden detail route**

Single-contract deep-dive page with validation, automatic holiday-shift redirection, and expired-contract recovery links.

- **Header & Actions (`ContractActions`)**: Contract title, `SourceBadge`, DTE, Lot size, moneyness (`ITM`/`ATM`/`OTM`), `BuildupBadge`, **`Buy` / `Sell` toggle**, **`Add to builder`**, and **`Paper trade`**. *Use*: Jump straight into execution staging or strategy analysis for a single leg.
- **Contract Switcher (`ContractPanels.tsx`)**: `CE`/`PE` toggle, strike stepper (`‹` / dropdown / `›`), expiry dropdown, and link back to Option Chain. *Use*: Rapidly flip strikes, sides, or expiries.
- **Summary Stat Group (8 cells)**: `LTP`, `Spot`, `IV`, `Open interest`, `Volume`, `Intrinsic / Time value`, `Delta · Gamma`, `Theta · Vega`. *Use*: Complete live quote and Greeks readout.
- **Intraday Charts (`IntradayCharts.tsx`, synced `09:15–15:30 IST` axis)**:
  1. **LTP vs spot** (dual-axis + **CSV export**)
  2. **Open interest** (step-line OI + signed green/red ΔOI bars)
  3. **Implied volatility**
  4. **Volume** (interval bars)
  5. **Greeks over time** (2×2 grid: Δ, Γ, Θ, ν)
  - *Use*: Diagnose intraday option responsiveness, buildup bursts, IV crush/expansion, and gamma/theta acceleration.
- **Market Depth & Contract Facts**: Level-1 **Bid/Ask cards** with balance bar, `Mid`, `Spread`, `Spread %` (warns >3%); **Facts list** (`Expiry`, `Lot size`, `Premium/lot`, `Breakeven`, `Chance ITM`, `Theta/lot`). *Use*: Check execution slippage and exact position economics before entering.
- **Daily History (`DailyHistory.tsx`)**: `5D`/`10D`/`20D` toggle, NSE bhavcopy `Close` line + `Open interest` bars chart, and scrollable table (`Date`, `Close`, `Settle`, `OI`, `OI chg`, `Volume`, `Underlying`). *Use*: Review multi-day closing marks and overnight OI trends.

---

## Volatility

### 11. Volatility — `/volatility`
**Source**: [src/pages/Volatility.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Volatility.tsx) · **Shortcut**: `G V` · **Badge**: New

Complete Black-76 volatility analytics terminal (solved on put-call parity forward) spanning historical IV rank, smile/SVI fit, term structure, volatility cones, 2D IV surfaces, expected moves, India VIX regimes, cross-symbol comparison, and an IV-change screener.

- **Header & Symbol Switcher**: `SourceBadge`, spot badge, `IV30` badge, segmented index buttons (`NIFTY`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY`, `SENSEX`), and 20-stock F&O dropdown.
- **9 Tabs (URL-synced `?tab=`)**:
  1. **Overview (`IVOverview.tsx`)**: `India VIX` vs `ATM IV30` basis toggle (`NIFTY`), 6 stat tiles (`VIX/IV30`, `IV rank`, `IV percentile`, `HV20`, `VRP`, `HV60`), regime badge, **bhavcopy IV history backfill** (`30` / `90` / `250 days` with progress/stop), **IV vs HV20/HV60 chart**, and **5 realised vol estimators** (`C2C 10d/20d/60d`, `Parkinson 20d`, `Yang-Zhang 20d`). *Use*: Assess whether options are historically expensive/cheap and measure volatility risk premium.
  2. **Smile (`SmileChart.tsx`)**: Expiry selector, switches for **`1 h ago`**, **`Yesterday`**, and **`SVI fit`** (parametric curve with RMSE); badges for `ATM`, `RR25`, `BF25`, `25Δ P/C`, `Fwd`, and yesterday deltas; OTM composite smile chart. *Use*: Inspect skew, tail risk, intraday/overnight skew shifts, and mispriced wings.
  3. **Term structure (`TermStructure.tsx`, `AtmIvHistory.tsx`)**: Shape badge (`Contango` / `Backwardation` / `Flat`), ATM IV + Yesterday + **Forward vol** chart & table (`DTE`, `ATM IV`, `vs yday`, `Fwd vol`, `RR25`, `BF25`), plus **ATM IV history by expiry** (up to 4 expiries overlaid with 1y `IVR 0` / `IVP 50` / `IVR 100` lines + lifespan table). *Use*: Spot event-risk backwardation and evaluate calendar spreads.
  4. **Vol cone (`VolCone.tsx`)**: `5/10/20/30/60/90`-day windows showing min–max band, 25th–75th IQR, median, current realised vol, and ATM IV by expiry overlaid on DTE + full table. *Use*: Pick optimal maturity to buy or sell volatility against historical norms.
  5. **Surface (`SurfaceHeatmap.tsx`)**: `Delta` / `Moneyness` axis × `IV` / `vs ATM` / `vs yesterday` value toggles; colour-coded expiry-by-strike heatmap table + normalized **Skew by expiry** multi-line chart (up to 6 expiries). *Use*: Compare wing pricing and skew steepness across maturities in one grid.
  6. **Expected move (`ExpectedMoveTable.tsx`)**: Front-expiry visual band (`2σ`, `1σ`, `0.85× straddle`, spot marker) + expiry table with `IV 1σ`, `1σ/2σ ranges`, `Straddle`, `Straddle×0.85`, ratio, and historical **`1σ hit rate`**. *Use*: Choose statistically informed strangle/condor strikes.
  7. **India VIX / `<SYMBOL> Volatility` (`VixPanel.tsx`)**: 6 KPI tiles (`VIX/IV`, `1Y percentile`, `Daily 1σ`, `Weekly 1σ`, `VRP`, `% windows > next 21d RV`), 252-day chart with P10/P25/Median/P75/P90 bands, VIX vs HV20 vs forward 21d RV chart, **1d/5d hit-rate vs 68.3% bars**, **regime performance table** (incl. model 5-session short straddle P&L & win rate), and **Weekly vs monthly ATM IV** spread chart. *Use*: Macro fear regime analysis and short-straddle expectancy by vol bucket.
  8. **Compare (`ComparePanel.tsx`)**: Fixed 4 indices + up to **4 added stocks** (`?cmp=`); sortable table (`ATM IV`, `IVP`, `PCR`, `Max pain`, `Expected move`, `Straddle`) + **`BANKNIFTY − NIFTY IV spread`** chart with mean ± 1 SD band and Z-score. *Use*: Relative-value volatility scanning and index spread mean-reversion.
  9. **Screener (`VolScreener.tsx`)**: Background scanner over 25 symbols (auto-repeats every 5 min during market hours) with Pause/Resume, Rescan, **CSV export**, `All`/`Indices`/`Stocks` filter, **Top 5 IV gainers & losers** leaderboards, and sortable table (`ATM IV`, same-expiry `Prev close`, vol-pt `Change`). *Use*: Catch sharp day-over-day IV expansion or crush without expiry-roll noise.

---

## Positioning

### 12. Gamma Exposure (GEX) — `/gex`
**Source**: [src/pages/GammaExposure.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/GammaExposure.tsx) · **Shortcut**: `G X` · **Badge**: New

Dealer/writer gamma, delta, vanna, and charm exposure terminal supporting both Indian seller-view and US dealer-model sign conventions.

- **Header & Toolbar**: `GexSourceTag`, Underlying selector (5 indices + any F&O stock via URL), Refresh, **Expiry scope** (`Nearest expiry` vs `All expiries`), and **`ConventionToggle`** (**Seller view (India)** vs **Dealer model (US)** with explainer). *Use*: Switch sign assumptions cleanly to match Indian writer-dominated market structure or US dealer-hedging frameworks.
- **Gamma Profile & Key Levels (`GexProfileChart.tsx`, `GammaLevelsCard.tsx`)**: Hypothetical ±5% spot area chart of total GEX (₹ Cr per 1% move) with `Spot`, `Gamma flip`, `Call wall`, `Put wall`, and damping/amplification regime labels; right-hand panel listing 5 key levels + `Net GEX` / `Net DEX` totals. *Use*: Identify stabilizing pin zones vs accelerating breakout zones.
- **Exposure by Strike (`ExposureBars.tsx`)**: Switch between **`GEX`**, **`DEX`**, **`VEX`** (vanna), and **`CEX`** (charm) across `±10` / `±20` / `All` strikes; displays live India VIX badge and dynamic hedging-impact estimates (`Net VEX × ΔVIX`, daily charm drift). *Use*: Pinpoint strike-level hedging concentrations and secondary Greek flows.
- **Levels Through the Session (`LevelsHistoryCard.tsx`)**: Intraday chart tracking `Spot`, `Call wall`, `Put wall`, and `Flip` + sub-chart of total GEX + **`Changed since open`** summary listing moved levels and wall roll counts. *Use*: Watch call/put walls retreat or tighten intraday.
- **Hedging Pressure (`HedgePressureCard.tsx`)**: HIRO-style cumulative estimate (`dOI × delta × lot × spot`) in ₹ Cr — 4 KPIs (`Net`, `Calls`, `Puts`, `0DTE only`) + chart vs spot. *Use*: Gauge forced futures buying/selling from option writers.
- **Strike × Expiry Heatmap (`ExposureHeatmap.tsx`)**: Select `Net GEX`, `Net DEX`, `Open interest`, or `Change in OI` across `±10` / `±20` / `All` strikes; auto-centers on Spot row with inline `CW`, `PW`, and `F` cell markers. *Use*: Spot clustering across both strikes and maturities.
- **Explainer Accordion (`GexExplainer.tsx`)**: 5 sections explaining GEX, sign conventions, walls/flip, DEX/VEX/CEX, and units/assumptions.

---

### 13. Options Flow — `/flow`
**Source**: [src/pages/Flow.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Flow.tsx) · **Shortcut**: `G F` · **Badge**: Beta

Derived interval-flow tape, cumulative premium tide, hedging pressure, unusual activity scanner, and hot-chain leaderboards built from live snapshots recorded in IndexedDB (`NIFTY`, `BANKNIFTY`, `SENSEX` + up to 4 added stocks).

- **Header & Summary Strip**: `ModeBadge`, `DerivedBadge`, **`Sample session` switch**, and **6-cell `StatStrip`** (`Premium traded`, `Calls net`, `Puts net`, `Net premium`, `At the ask %`, `Mid / unclear`). *Use*: Monitor aggregate aggressive option buying vs selling across the session.
- **5 Tabs (URL-synced `?tab=`)**:
  1. **Tape (`FlowFilters.tsx`, `FlowTape.tsx`)**: Filters (`Underlying`, `Min premium` Any–₹1Cr+, `Expiry`, `0DTE only`, `Type`, `Side` Ask/Bid/Mid, `Moneyness` ITM/ATM/OTM, `OI` Opening/Closing, `Reset`); paginated newest-first table (50/page) with **CSV export**, responsive mobile cards, and deep links to Contract Detail & Option Chain.
  2. **Premium Tide (`PremiumTideChart.tsx`, `HedgePressureCard.tsx`)**: Market-aggregate cumulative call/put/net tide chart, **Hedging Pressure** panel with underlying switcher, and per-underlying 2-column tide charts overlaid with spot.
  3. **Unusual (`UnusualScanner.tsx`)**: Editable **Thresholds popover** (`Vol/OI`, `Vol × 5d avg`, min index/stock premium, min contracts), `Add underlying` dropdown (up to 4 extra stocks), **4 Preset radio cards** (`All unusual`, `Fresh OTM call buying`, `Put writing at support`, `Far-OTM lottery`), and top-60 results table with signal badges.
  4. **Leaderboards (`HotChains.tsx`)**: **Hottest chains** stacked call/put premium bars, **Top-premium contracts** (top 12), and live NSE **OI spurts** (`Contracts` / `Underlyings` toggle, top 15 with buildup badges).
  5. **How it works (`FlowExplainer.tsx`)**: 8-item accordion detailing interval-flow construction, side inference/tick test, opening/closing tags, thresholds, local storage, and limits.

---

### 14. FII / DII Positioning — `/participants`
**Source**: [src/pages/Participants.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Participants.tsx) · **Badge**: New

Participant-wise NSE F&O Open Interest & Volume dashboard (`FII`, `DII`, `Pro`, `Client`) paired with FII/DII equity cash-market flows (published by NSE ~18:00–20:00 IST).

- **Header Controls**: `SourceBadge`, **IST Report Date Picker** (auto-snaps weekends/holidays back to previous trading day), `Latest` button, history window (`20D` / `30D` / `60D` / `90D` / `1Y`), and Refresh.
- **Headline Positioning (`StatStrip`, 6 KPIs)**: `FII idx fut long %`, `FII idx fut net`, `Client idx fut net`, `FII idx calls net`, `FII idx puts net` (inverted colour), `Session`. *Use*: One-line institutional pulse.
- **Top Row**: **FII index futures long % Gauge Dial** (`FiiLongGauge.tsx` with 6 positioning zones + 20-session trend chart with extreme bands) & **FII summary by segment** table (`Net OI`, `Long %`, `Net vol`). *Use*: Spot crowded extreme long/short positioning.
- **Participant-wise Positions (`ParticipantTable.tsx`)**: Switch across **6 products** (`Index/Stock` × `Futures/Calls/Puts`) and **Open interest / Volume**; displays `Long`, `Short`, `Net`, `Net chg`, `Long %` bar, `Long % chg`, `L/S ratio`, and market total check. *Use*: See exact zero-sum positioning across FII, DII, Pro, and Client.
- **Index Options & Participant Comparison (`PositioningChart.tsx`)**: Side-by-side panels (`FII` fixed left; switchable `FII`/`DII`/`Pro`/`Client` right) with 4 KPIs, Call/Put Long vs Short hatched bar chart, and net trend line chart. *Use*: Track institutional option writing vs buying conviction.
- **Client vs FII Mirror (`MirrorChart.tsx`)**: `Index futures net` vs `Net index direction`, optional `Show Pro` / `Show DII` checkboxes, level & daily-change Pearson correlations, and mirrored area chart. *Use*: Measure retail vs foreign positioning inversion.
- **Extreme & Next-Day NIFTY Link (`LeadLagPanel.tsx`)**: Percentile rank, range, correlations, and scatter plot of daily `Δ FII long %` vs next-day NIFTY return. *Use*: Empirically check whether FII shifts have led index returns.
- **Cash Market: FII / DII Flows (`CashFlowBars.tsx`)**: Daily & MTD KPIs, `Daily net` / `Cumulative` toggle (`20D`/`60D`/`All`), bar/line chart, and 6-month **Monthly totals** table. *Use*: Spot cash vs futures hedging divergences.
- **Explainer Accordion (`ParticipantExplainer.tsx`)**: 7 items covering participant definitions, timing, interpretation, and SEBI caution.

---

### 15. Futures & Rollover — `/futures`
**Source**: [src/pages/Futures.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Futures.tsx) · **Badge**: New

NSE UDiFF F&O bhavcopy analytics for index futures (`NIFTY`, `BANKNIFTY`, `FINNIFTY`, `MIDCPNIFTY`) and stock futures (16 default stocks + any F&O stock via search).

- **Header Controls**: `ModeBadge` (`NSE · end of day` / `Saved copy` / `Sample data`), `SymbolSearch`, Refresh.
- **Overview Table (`FuturesOverviewTable.tsx`)**: `Index` / `Stocks` toggle; 11-column sticky table (`Symbol` clickable, `Spot`, `Near`, `Next`, `Far`, `Basis`, `Carry p.a.`, `Roll cost p.a.`, `Rollover` bar, `Fut OI`, `Buildup`). *Use*: Scan carry, discounts, rollover pace, and buildup across the universe.
- **History Backfill Bar (`HistoryLoader.tsx`)**: Shows cached vs missing bhavcopy days with **`Load NSE history (<N>)`** button, progress bar, and `Stop`.
- **Detail Row 1**:
  - **Term structure (`TermStructure.tsx`)**: `Near` / `Next` / `Far` series cards (price, chg, basis, carry, OI, OI chg, DTE, buildup) + **Fair-value strip** (`Fair value`, `Near vs fair`, `Implied dividend`, `Carry cont.`). *Use*: Detect mispricing vs cost-of-carry fair value.
  - **Rollover vs last 3 expiries (`RolloverCompare.tsx`)**: `Rollover now` & `Roll cost p.a.` vs 3-expiry average meter, plain-English reading, and matched `T-N` reference dates. *Use*: Check if rolling is aggressive/weak or cheap/expensive vs recent cycles.
- **Detail Row 2**:
  - **Futures OI vs price (`OiPriceChart.tsx`)**: Two vertically synced charts (stacked Near/Next/Far OI bars above Near future vs Spot lines, last 20 sessions). *Use*: Visually identify buildup/unwinding cycles.
  - **Expiry-week roll tracker (`RollTracker.tsx`)**: `T-5` through `Expiry` chart (prior-cycle min–max band, 3-cycle average, current cycle) + comparison table. *Use*: Track rollover velocity day-by-day during expiry week.

---

## Strategy

### 16. Strategy Builder — `/strategy-builder`
**Source**: [src/pages/StrategyBuilder.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/StrategyBuilder.tsx) · **Shortcut**: `G S`

Full multi-leg options & futures payoff workbench supporting up to **10 legs**, live/manual pricing, Black-76 scenario sliders, Monte-Carlo P50, Indian margin & charges, templates, wizard, snapshots, PNG export, and paper/basket hand-off.

- **Header & Actions**: Data source badge, **`Paper trade`** (`/paper-trading?legs=…`), **`Save as basket`** (resolves legs against Dhan live chain in `SaveBasketDialog`, saves locally without ordering), and **Shortcuts popover**.
- **Banners**: Read-only **Shared snapshot banner** (`Open live` / `Edit a copy`), **Skipped multi-symbol basket banner** (with swap buttons), and dismissible **SEBI FY22–FY24 risk notice**.
- **Toolbar**: `SymbolPicker` (indices + F&O stocks), Expiry dropdown, `Spot`/`Lot`/`ATM IV` readout, **Price mode** (`Mid` / `LTP` / `Natural`), **`Refresh to market`** switch, **`Templates`** sheet, **`By view`** wizard, and **`Save & share` menu** (`Save…`, `Saved strategies` load/delete, `Copy share link`, `Copy trade summary`, `Copy as image`, `Download payoff PNG`, `Add to Positions` with sample-data warning dialog).
- **Strategy Legs Panel (`LegTable.tsx`, `LegEditor.tsx`)**: Up to 10 legs with enable switch, `B`/`S` toggle, `CE`/`PE`/`FUT` select, Expiry, Strike, remove, Lots stepper, Entry price (amber ring when manually overridden + reset button), per-leg debit/credit/IV, **`Add leg (N)`**, `Clear`, net premium, and 6 empty-state quick templates.
- **Mini Option Chain Picker (`MiniChainPicker.tsx`)**: `±6`/`±10`/`±15` strikes around ATM with quick `B`/`S` add buttons (highlights ATM, ITM, and used strikes).
- **Interactive Payoff Chart (`PayoffChart.tsx`)**: Spot zoom (`±3%` / `±6%` / `±10%` / `±20%`), **Target date slider** (`Now` → `Expiry`), **IV shift slider** (`−10` to `+10` vol pts + **`IV crush`** & `Reset` buttons), zero-split expiry profit/loss area, target-date line, `IV 1σ/2σ` bands, breakevens, spot line, and rich hover tooltip.
- **Stats Panel (`StatsPanel.tsx`)**: 11 tooltip-explained tiles — `Max profit`, `Max loss`, `Reward : risk`, `POP` (lognormal smile-IV), **`P50`** (1,200-path Monte-Carlo chance to hit 50% profit), `Expected value`, `Breakevens` (gross + after costs), `Funds required` (`SPAN`/`Exposure`/`ELM`/`Hedge benefit`), `Return on funds`, `Charges`, and `P&L now`.
- **P&L Heat Table (`PnlHeatTable.tsx`)**: 2D projection grid (`σ steps` or `Strikes` × up to 9 dates) in `₹` or `% max risk / margin`, with **CSV export**.
- **Greeks Table (`GreeksTable.tsx`)**: Signed per-leg & Net `Delta`, `Gamma`, `Theta ₹/day`, `Vega ₹/pt` + plain-English exposure bullets.
- **Charges Breakdown (`ChargesBreakdown.tsx`)**: Broker preset dropdown, `Include exit` round-trip toggle, itemized Indian fees/taxes, and exercise STT note.
- **Template Library Sheet (`TemplateLibrary.tsx`)**: Searchable slide-over with 4 tabs (`Bullish`, `Bearish`, `Neutral`, `Volatile`), risk badges, live leg previews, and SVG sparklines.
- **Strategy Wizard Dialog (`StrategyWizard.tsx`)**: Pick market view, target price (`−2.5σ` to `+2.5σ` slider), and target date; ranks top 8 templates with `#1 Best fit`, `Return`, `Net P&L`, `Margin`, `POP`, and **`Use`** button.
- **Keyboard Shortcuts**: `N` add leg · `Space` flip B/S · `Delete` remove focused leg · `[`/`]` shift all strikes ±1 step · `Shift+[`/`Shift+]` shift focused leg ±1 step.

---

### 17. Strategy Optimizer — `/optimizer`
**Source**: [src/pages/Optimizer.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Optimizer.tsx) · **Badge**: New

Web Worker–powered strategy scanner that enumerates and ranks liquid multi-leg NSE structures matching your exact price target, date, budget, and risk tolerance.

- **Header & Market Strip**: `SourceBadge`, `Margin & POP derived` badge, and 6-cell strip (`Spot`, `ATM IV`, `IV 1σ EM`, `Straddle EM`, `To target date`, `Lot size`).
- **Settings Sidebar (`OptimizerForm.tsx`)**:
  - `Underlying`, `Expiry`, numeric `Target price`.
  - **Interactive Target Price Chart (`TargetPriceChart.tsx`)**: Draggable lognormal distribution with shaded `1σ` band (keyboard slider: arrows = 1 strike, `PageUp`/`PageDown` = 1σ, `Home`/`End` = ±3σ) + **5 sentiment pills** (`Very Bearish` → `Very Bullish`).
  - **Target Date** calendar (`Today` / `Midway` / `Expiry` quick pills).
  - **Budget (margin)** (`₹25K` / `₹50K` / `₹1L` / `₹2L` / `₹5L` presets) & **Max lots** (1–100).
  - **Preference slider**: `Max chance (POP)` ↔ `Balanced` ↔ `Max return (ROI)`.
  - **`Defined risk only`** switch.
  - Collapsible **Liquidity & scan settings**: `Strikes ± ATM`, `Min OI %`, `Max spread %`, `Min premium ₹`, `Fill price` (`Mid`/`Natural`), **Strategy families** checkboxes, `Reset to defaults`.
- **Results Panel (`ResultsGrid.tsx`, `ResultCard.tsx`, `ResultsTable.tsx`)**:
  - Layout toggle (**Table / Cards**), live progress bar, scan telemetry (`Scanned`, `Fit budget`, `Illiquid`, `Undefined risk`, `Over budget`, `No profit at target`, Worker runtime), `Newer chain · re-run` prompt.
  - Tabs: **Top picks** + per-category tabs with counts.
  - Each ranked strategy shows risk badge, plain-English payoff description, **Return on funds %**, **POP %**, Recharts **`MiniPayoff`** chart, itemized legs, 6 metric tiles (`Net profit`, `Max loss`, `Max profit`, `Funds est.`, `Credit/Debit`, `Charges`), and actions: **Open in Builder**, **Paper trade**, and **Basket**.
  - *Use*: Systematically discover the highest-ROI or highest-probability defined-risk trade for a specific target and capital budget.

---

### 18. Backtester — `/backtest`
**Source**: [src/pages/Backtest.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Backtest.tsx) · **Badge**: New

End-of-day options strategy backtester running in a Web Worker against either official **NSE bhavcopy** archives (cached in IndexedDB) or a seeded 1-year sample dataset, with VIX-regime splits and realistic dated Indian charges.

- **Settings Sidebar (`BacktestForm.tsx`)**:
  - **Data**: `Sample dataset` vs `NSE bhavcopy`, Underlying, Period.
  - **Strategy**: Grouped template dropdown (`Bullish`/`Bearish`/`Neutral`/`Volatile`), Lots (1–500), Capital.
  - **Entry**: `Weekly (nearest)` vs `Monthly`; `Days to expiry` vs `Weekdays` (Mon–Fri multi-select).
  - **Strikes**: `Template`, `ATM ± N`, `Delta` target, or `Premium ₹` target.
  - **Exits**: Optional `Profit target %`, `Stop loss %`, `Days held`, `Exit at DTE`.
  - **Costs**: Broker preset & `Slippage %`.
  - Sticky footer: **`Run backtest` / `Cancel`** + `Reset settings`.
- **3 One-Click Presets**: **Weekly short strangle** (0.20Δ, 7 DTE, TP50/SL100), **Monthly iron condor** (0.16Δ, 30 DTE, TP50/SL200, exit 7 DTE), **Monday long straddle** (ATM, TP40/SL40, hold 2d).
- **Results View**:
  - **8 Summary KPIs (`BacktestSummary.tsx`)**: `Net P&L`, `Win rate`, `Expectancy`, `Profit factor`, `Max drawdown`, `Max losing streak`, `Sharpe` (+ CAGR/Recovery), `Charges paid`.
  - **Synced Equity Curve & Drawdown Charts (`EquityChart.tsx`)**: Mark-to-market cumulative net P&L and `%`/₹ drawdown.
  - **4 Breakdown Tabs + CSV Export**: **Trades** (paginated, `Worst first` / `Sort by date`, legs w/ `*` modeled flag, `ExitReason` badge, **Open in Strategy Builder** icon per trade), **VIX regime**, **Weekday**, and **Exit reason** (`SplitTable.tsx`).
  - **How this was tested**: Transparent assumptions, historical lot-size transitions, skipped signals, and run warnings.
  - *Use*: Validate strategy edge, drawdowns, cost drag, and VIX sensitivity before risking capital.

---

### 19. Calculators — `/calculators`
**Source**: [src/pages/Calculators.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Calculators.tsx) · **Badge**: New

An 8-tab suite of precision Indian F&O calculators (all tabs stay mounted so inputs persist when switching tabs; live spots prefill via `SpotBadge`).

1. **Charges (`?tab=charges`)**: Multi-leg trade builder (`CE`/`PE`/`FUT`, Buy/Sell, lots, NSE/BSE), broker presets + **Custom brokerage** mode, dated **STT rate table** (incl. 1 Apr 2026 rates), per-trade & total charges, turnover, charges vs gross %, 6-component breakdown bar, and **breakeven per lot**. *Use*: Know exact net P&L and breakeven points after Indian taxes.
2. **Margin (`?tab=margin`)**: 7 quick presets (`Short straddle`, `Short strangle`, `Iron condor`, `Bull put spread`, `Bear call spread`, `Naked put`, `Short futures`), custom leg editor, **16-scenario SPAN approximation**, hedge benefit, expiry-day ELM, and **`Open in Strategy Builder`** button. *Use*: Estimate required funds before entering multi-leg trades.
3. **Position size (`?tab=size`)**: Fixed % account risk sizing (warns >5%) across 3 modes (**Manual** max loss/lot, **Stop-loss** price, **Saved strategy** draft/saved), recommended lots, capital at risk, unused budget, and **`0.5%–5%` risk ladder table**. *Use*: Avoid oversizing trades.
4. **Option price (`?tab=price`)**: Dual model (**Black-Scholes spot** / **Black-76 futures**), expiry date or days input, `r`/`q`/`IV`, `Per lot` switch, CE/PE fair value (`P(ITM)`, intrinsic, time value), **9 Greeks table** (`Delta`, `Gamma`, `Theta cal/trd`, `Vega`, `Rho`, `Vanna`, `Charm`, `Vomma`), **put-call parity check**, and `±4` strike ladder. *Use*: Price theoretical fair values and second-order Greeks.
5. **IV (`?tab=iv`)**: Back-solves implied volatility from market premium (with arbitrage-floor validation), displays model price, intrinsic/time split, Greeks, and **IV bump sensitivity** (`−2` to `+2` vol pts). *Use*: Check implied vol and vega exposure for any quote.
6. **Exercise STT (`?tab=exercise`)**: Side-by-side **Square off** vs **Let it expire** comparison for ITM long options with exact STT/brokerage breakdown, rupee winner, and **square-off threshold bid**. *Use*: Avoid the costly expiry-day ITM exercise STT trap.
7. **Futures basis (`?tab=basis`)**: Measures `Basis`, `Annualised carry`, `Implied dividend yield`, mispricing vs theoretical fair value, and per-lot equivalents. *Use*: Evaluate futures premium/discount and carry yields.
8. **Lot & expiry (`?tab=lots`)**: Searchable directory of all F&O contract specs (`Lot size`, `Effective date`, `Strike step`, `Tick`, `Freeze qty`, `Lot size history`) + **next 6 holiday-adjusted expiries** flagging shifted dates. *Use*: Instant reference for contract sizing and expiry rules.

---

## Trade

### 20. 1Cliq Trade — `/one-cliq`
**Source**: [src/pages/OneCliq.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/OneCliq.tsx) → [OneCliqTerminal.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/features/one-cliq/OneCliqTerminal.tsx) · **Shortcut**: `G T` · **Badge**: Beta

Keyboard-first rapid scalping & execution terminal designed with strict safety gates, server-side risk-engine monitoring, and emergency panic controls. *(Note: Phase 1 executes **PAPER** fills; the live order-placement branch explicitly refuses rather than silently faking a live fill, while panic/risk/lock hooks call real backend routes.)*

- **Arming Gate & Safety Status**:
  - **ArmBanner**: Distinct `ONE-CLICK: OFF` (dashed neutral) vs pulsing red **`ONE-CLICK ARMED`** with 90 s auto-disarm countdown (disarms on tab hide, window blur, unmount, or `Esc`). Enforces a 4-gate arming model.
  - **RiskEngineStatusBadge**: Polls `/api/risk-status` every 2 s (`alive` / `feed disconnected` / `unreachable`, armed leg count, staleness >5 s).
  - **TradingLockBanner**: Entry-only lock display (`LOCKED_BY_USER`, `LOCKED_BY_MTM_LOSS`, `LOCKED_BY_DAILY_LOSS_LIMIT`, `LOCKED_BY_ENGINE_FAULT`); loss locks require typing actual loss figure to unlock; panic exits `F6`/`F7` stay active.
  - **TerminalHeaderBar**: Active broker + masked ID, settings link, WebSocket feed badge, **Cheat Sheet `?`**, and IST clock.
- **Instrument & Execution Parameter Bars**:
  - **InstrumentBar**: `Exchange` (`NSE`/`BSE`/`MCX`), `Segment`, `Symbol`, `Expiry`, read-only CE/PE strikes (stepped via cards/`Shift+Arrows`), `Qty` stepper + 5 lot presets (`1, 2, 5, 10, 20` bound to `1`–`5`), `Product Type` (`INTRADAY`/`MARGIN`).
  - **ExecutionParamsBar**: `Order Type` (`MARKET_PROTECT`/`MARKET`/`LIMIT`), `Market Protection %`, and predefined **SL / Target** (`Spot pts`, `Premium ₹`, `%`).
- **Live Quote Strip (`LegQuoteCard.tsx`)**: 3 cards — **Call Leg**, **Spot Index**, **Put Leg** — with strike `−`/`+` steppers, non-interactive `DayRangeMeter`, LTP, change, and `STALE Xs` indicator (>10 s without tick).
- **Action Bar & Panic Controls (`ActionBar.tsx`)**:
  - **Sell Call (`↓`)** / **Buy Call (`↑`)** / **Buy Put (`→`)** / **Sell Put (`←`)** (gated by `HOT` + rate limiter: max 3/sec, 20/min, 2 s lockout).
  - **Close All (`F6`, double-tap within 2 s)** — closes shorts first in paper; invokes 3-wave `panicCloseAll` sweep in live.
  - **Cancel All (`F7`)** — cancels resting orders via `panicCancelAll` in live.
- **Status Message Line (`MessageLine.tsx`)**: Live `aria-live` readout for fills, slippage, rejects, rate-limit refusals, and panic confirmations.
- **Positions Grid & Server Risk Arming (`PositionsGrid.tsx`, `RiskTriggerCell.tsx`)**: Sortable table with live MTM, per-leg **`Set SL` / `Set Target`** (in spot pts matching backend `riskMath.mjs`, arm/disarm/retry states), and quick **`25%`/`50%`/`75%`/`100%` Exit** buttons.
- **Hotkeys & Cheat Sheet (`KeymapCheatSheet.tsx`)**: `↑`/`↓`/`→`/`←` execute (HOT only) · `Shift+Arrows` step strikes · `+`/`-` lots · `1`–`5` lot presets · `E`/`Shift+E` expiry · `O` arm/disarm · `Esc` disarm · `F6` close all (double-tap) · `F7` cancel all · `?` cheat sheet. *(Shortcuts `B`, `A`, `X`, `Alt+1–4`, `S`, `Shift+S` are reserved for the live book.)*

---

### 21. Orders — `/orders`
**Source**: [src/pages/Orders.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Orders.tsx) · **Badge**: Beta

Today's real **Dhan order book** (`/v2/orders`, auto-polls every 15 s when Live Trading is enabled in Broker Settings).

- **Header**: `Live trading on` / `off` badge and **Refresh** button.
- **Order Book States**: Empty-state prompt to enable Live Trading in Broker Settings when off; loading spinner; no-orders state (with static IP whitelist reminder); and full **Orders Table** (`Order ID`, `Symbol`, `Side`, `Qty`, `Price`, `Status` badge [`TRADED`/`PENDING`/`TRANSIT`/`REJECTED`/`CANCELLED`/`EXPIRED`], `Time`, and destructive **Cancel (`X`)** button on `PENDING`/`TRANSIT` resting orders).
- *Use*: Audit real broker executions/rejections and cancel resting orders directly from the terminal.

---

## Portfolio

### 22. Position Tracker — `/position-tracker`
**Source**: [src/pages/PositionTracker.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/PositionTracker.tsx) · **Shortcut**: `G P`

Live mark-to-market tracker for manually entered option positions (**Tracked**, saved in `optionsdesk_positions`) or a read-only live view of **Paper Trading** positions, with beta-weighted NIFTY risk and expiry settlement.

- **Header & Banners**: **Tracked / Paper** toggle, quote IST timestamp, Journal link, JSON **Export / Import**, **`Add position`** form toggle; contextual banners for Paper mode, sample data, and **Settle expired** trigger.
- **Add Position Form (`AddPositionForm.tsx`)**: Symbol autocomplete, `ExpiryPicker` (next 8 or custom date), `CE`/`PE`, `Buy`/`Sell`, strike, lots, auto lot size, entry price (with **Use live LTP** button), optional tag, and live qty/premium/charges preview.
- **Portfolio Risk Tiles (`PortfolioGreeks.tsx`, 8 KPIs)**: `Net MTM`, `Realised`, `Theta ₹/day`, `Vega ₹/pt`, `Γ P&L (1% move)`, **`NIFTY Δ (β-wtd)`**, `Margin used`, and `Capital at risk` (`Unlimited` warning on naked shorts).
- **Management Hints (`ManagementHints.tsx`)**: Severity-sorted actionable cards (`Expired positions`, `50% max profit captured`, `Roll untested side` suggesting delta-matched strike, `Delta hedge` in futures lots, `Short gamma on expiry day` ELM warning, `ITM long exercise STT`).
- **5 Tabs**:
  1. **Open**: Grouped by strategy/expiry; inline click-to-edit **Lots** and manual **CMP** override (with reset-to-live button), IV, `Δ lots`, `θ`, `Vega`, Gross/Net P&L, `CloseDialog` (preview exit charges & net), Delete with Undo, `Clear all`.
  2. **Greeks by underlying**: Underlying spot, `Δ lots`, **1-year beta `β`**, NIFTY-equivalent lots, suggested **futures hedge**, `θ`, `Vega`, `Γ P&L 1%`, margin, and at-risk capital.
  3. **Scenarios (`ScenarioGrid.tsx`)**: `Now` / `+1 day` / `+3 days` Black-76 repricing matrix (**IV `+5 / 0 / −5`** × **Spot `−3%` to `+3%`**).
  4. **Payoff (`PortfolioPayoff.tsx`)**: Underlying selector + `T+0 (now)` vs `At expiry` payoff chart with spot & breakeven lines.
  5. **Closed**: Realised trade history with settlement badge, `STT ex.` flag, win %, gross, charges, net, and `Clear history`.
- **Settle Expired Dialog (`SettleDialog.tsx`)**: Enter settlement spot per `(symbol, expiry)`, preview intrinsic exits, exercise STT, and net P&L, then settle in one click.

---

### 23. Paper Trading — `/paper-trading`
**Source**: [src/pages/PaperTrading.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/PaperTrading.tsx) · **Badge**: New

Realistic virtual options trading sandbox (`mc_paper_v1`, multi-tab warning) with live ticks, slippage, dated Indian charges, automatic LIMIT/SL/target execution, 15:30 IST expiry settlement, entry volatility context, and SEBI-style risk guardrails.

- **Header & Account KPI Strip (6 tiles)**: Live VIX / sample badges, Journal link, **`Account` settings sheet**, JSON Export/Import; KPIs for `Equity`, `Return %`, `Available`, `Margin blocked`, `Unrealised`, and `Realised`.
- **Guardrail Bar (`GuardrailBar.tsx`)**: Shows **Beginner mode** (blocks naked selling), `Max loss per trade %`, today's P&L progress bar vs **Daily loss cap** (auto-trips kill switch), and **`Kill switch`** button (optional square-off all open positions).
- **Account Sheet (`AccountSheet.tsx`)**: Slippage %, broker charge preset, `Allow fills on sample quotes`, `Beginner mode`, max loss per trade %, daily loss cap ₹, virtual capital, and `Reset account`.
- **Order Ticket (`OrderTicket.tsx`)**: 19 symbols, next 8 expiries, scrollable **`±7` mini option chain** (click any CE/PE price to select), Bid/Ask/LTP/Mid/IV readout, Lots, `Market`/`Limit`, optional SL/Target, **mandatory Max Loss input** (with quick-fill button), live margin/charges/ELM preview, and guardrail check list.
- **5 Account Tabs**:
  1. **Positions**: Inline editable **Stop-loss** & **Target**, entry context chips (`IVP`, `VIX`, `DTE`, `IV`), `Analyse in builder`, and `Exit` at market.
  2. **Orders**: `Open`/`All` filter, type/origin, charges, status, entry context, and `Cancel`.
  3. **Closed trades**: Exit reason badge (`Expiry`/`SL`/`Target`/`Manual`), charges, net, entry context, and link to Journal edge analytics.
  4. **P&L calendar (`PnLCalendar.tsx`)**: Monthly Mon–Sun intensity heatmap with best/worst/all-time summary.
  5. **Ledger (`PaperLedger.tsx`)**: Totals (`Charges`, `STT exercise`, `Net premium`, `Settlements`), **CSV export**, and full running-balance ledger (entries >90 d archived monthly).
- **Basket Panel & Confirmation Dialog (`BasketConfirmDialog.tsx`)**: Stage option-chain baskets (`?legs=`), preview per-underlying SPAN margin, hedge benefit, charges, and enter mandatory basket max loss before placing all legs at market.

---

### 24. Trade Journal — `/journal`
**Source**: [src/pages/Journal.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Journal.tsx) · **Badge**: New

Post-trade analytics, FIFO round-trip matching, cost-drag analysis, and ITR-3 F&O turnover calculator across **Imported**, **Paper**, or bundled **Sample tradebook** data.

- **Header & Source Toggle**: `Imported` / `Paper` / `Sample` toggle, links to Positions & Paper Trading, and `TradeBook` cross-link.
- **Import & ITR Turnover Row**:
  - **ImportPanel**: Auto-detect or pick **Zerodha**, **Dhan**, **Upstox**, **Angel One**; drag-and-drop CSV (max 15 MB, browser-only, deduplicated on re-import), skipped-row inspector, and `Clear imports`.
  - **TurnoverCard**: Financial-year selector, **ICAI 2022 F&O turnover** (absolute P&L sum split options vs futures), gross P&L, expenses, net business income, and **Turnover CSV export**.
- **Filters & 8 KPI Stats**: `Period` (All / FY), **`Per position` / `Per leg`** grouping, `Close expired open options at ₹0` switch; KPIs for `Net P&L`, `Charges` (warns >40% of gross), `Expectancy`, `Win rate`, `Avg win / loss`, `Profit factor`, `Max drawdown`, and **`Eaten by charges`** count.
- **4 Analytics Tabs**:
  1. **Edge (`EdgeTable.tsx`)**: Expectancy, win rate, charges % gross, and net P&L split by `Strategy`, `DTE at entry`, `Entry weekday`, `Entry time (IST)`, `Underlying`, or `Tag`.
  2. **Gross vs net (`EquityCurve.tsx`)**: Cumulative gross area vs net line chart exposing fee drag over time.
  3. **P&L calendar (`PnLCalendar.tsx`)**: Monthly day-by-day intensity grid.
  4. **Trade log (`TradesTable.tsx`)**: Search, `All`/`Winners`/`Losers` filter, 100/page pagination, and **`NoteDialog`** to attach custom **Tags** & **Notes** (max 2,000 chars).

---

### 25. Alerts — `/alerts`
**Source**: [src/pages/Alerts.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Alerts.tsx) · **Badge**: New

Full alert rule manager supporting **15 rule types across 4 categories**, 4 notification channels, snoozing, bulk actions, market-snapshot trigger logs, and JSON import/export.

- **Header & KPI Strip (4 tiles)**: Live runner status badge (`sample data · alerts paused` when offline), **`New rule`**, JSON **Import** (512 KB max, up to 500 rules) / **Export**; KPIs for `Active rules`, `Fired today`, `Channels on`, and `Feeds`.
- **4 Tabs**:
  1. **Rules**: Search, category filter (`Price & volatility`, `Option chain`, `Flow & ban list`, `Positions`), checkboxes with bulk **Pause / Resume / Delete**, per-row coverage status badge, live value, toggle switch, and menu (**Edit**, **Test-fire**, **Snooze** 30 min / 2 h / end, **Delete**).
  2. **Log (`TriggerLog.tsx`)**: Last 200 triggers (`All` / `Market alerts` / `Tests` filter, **`Test-fire`** button), delivery status per channel, collapsible **market snapshot at trigger** (`Spot`, `PCR`, `ATM IV`, `IVP`, `Max pain`, `Gamma flip`, `Net tide`, `P&L`, `Net delta`), and 2-step **Clear log**.
  3. **Channels (`ChannelsPanel.tsx`)**: Configure **In-app toast**, **Browser notifications** (permission badge), **Sound** (volume slider 5–100% + `Play` chime test), **Webhook** (HTTPS JSON POST URL), and **`Send a test alert`**.
  4. **Ideas (`IdeasList.tsx`)**: Underlying selector + **14 one-click templates** (PCR cross 1.00, IVP >80/<20, ATM IV spike, wall shift, max pain/gamma flip cross, round price level, Tide flip, ₹50L+ opening print, repeated hits, F&O ban entry, ₹10k loss, delta ±100).
- **Rule Editor Dialog (`RuleEditor.tsx`)**: Supports all 15 rule types (`price_level`, `iv_level`, `ivp_level`, `atm_iv_spike`, `pcr_cross`, `oi_change_strike`, `oi_wall_shift`, `spot_cross_ref`, `strike_level`, `premium_tide`, `repeated_hits`, `big_opening_print`, `ban_entry`, `position_pnl`, `position_greek`), cooldown (`0` = re-arm on reset), optional name, **per-rule channel overrides**, and live plain-English preview.

---

## Learn

### 26. Learn (NISMExams) — `/learn`
**Source**: [src/pages/Learn.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Learn.tsx) · **Shortcut**: `G L` · **Badge**: New

Free India-focused options curriculum built with NISMExams.com featuring **7 paths, 16 lessons (120 min total), 6 interactive simulators, 16 quizzes, 35 metric explainers, and 74 glossary terms**.

- **Header, Glance Card & Risk Notice**: Dynamic CTA (`Start` / `Continue` / `Review`), exact course counts (`16 lessons`, `120 min`, `6 simulators`, `74 glossary terms`), and SEBI FY22–FY24 risk disclosure.
- **7 Learning Paths (searchable lesson cards)**:
  1. **Options 101** *(3 lessons)*: Calls & puts · Moneyness & premium · Lot sizes & expiries 2026
  2. **The Greeks** *(2 lessons)*: Delta & gamma · Theta, vega & rho
  3. **Volatility** *(3 lessons)*: IV, IVR & IVP · Expected move & straddle · Skew, RR25, vanna & charm
  4. **Strategies** *(2 lessons)*: Spreads, straddles & condors · POP, P50 & expected value
  5. **Risk & costs** *(3 lessons)*: Charges, STT & exercise trap · SPAN, exposure & ELM · Risk disclosure (SEBI data)
  6. **Reading OI, PCR & max pain** *(2 lessons)*: OI, buildups, basis & rollover · PCR & max pain
  7. **GEX for India** *(1 lesson)*: Gamma exposure on NSE (walls, flip & pinning)
- **Progress Tracker & NISMExams Banner** (sticky sidebar): SVG completion ring, per-path progress bars, `Reset progress`, and Series VIII prep links.
- **6 Interactive Simulators (`src/components/learn/sims/*`)**:
  1. **PayoffSim**: Up to 6-leg NIFTY builder with 6 presets, IV slider, expiry/T+0 chart, POP, max P&L, breakevens.
  2. **IVStraddleSim**: Draggable IV dot on straddle-vs-IV curve + DTE slider comparing 1σ IV vs `0.85× straddle`.
  3. **GreeksSim**: Call/Put, strike offset, DTE, IV sliders + dual-axis Delta/Gamma curve & all 5 Greeks.
  4. **ThetaDecaySim**: Expiry-day / 30-day decay curve with clickable IST clock scrubber + `% burnt in last hour`.
  5. **POPSim**: Short strangle / iron condor / straddle lognormal expiry density shaded profit/loss + EV & POP.
  6. **ChargesSim**: Round-trip vs exercise-vs-square-off comparison across pre/post 1 Apr 2026 STT rates.
- **Every Metric, Explained (35 cards)**: Interactive `MetricHelp` cards (formula, reading, India example, watch-out, lesson link).
- **Searchable Glossary (`Glossary.tsx`)**: **74 F&O terms** with search box, A–Z letter filters, inline MetricHelp popovers, and lesson links.

---

### 27. Lesson Viewer — `/learn/:slug`
**Source**: [src/pages/LearnLesson.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/LearnLesson.tsx) · **Hidden detail route**

Interactive reader for each of the 16 lessons: breadcrumb, level/duration/completion badges, rich content blocks (callouts, formulas, tables, live `contractTable`/`expiryList`, embedded lazy-loaded simulators, metric cards, external citations), **multiple-choice `Quiz`** (60% pass threshold, explanations, best score saved, auto-completes lesson), **`Mark as complete`** toggle, Previous/Next navigation, sticky path progress tracker, and unknown-slug recovery links.

---

### 28. About Terminal (Ecosystem) — `/ecosystem`
**Source**: [src/pages/Ecosystem.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/Ecosystem.tsx) · **Hidden route**

Overview page featuring **`Star on GitHub`** CTA, **8 Terminal Modules** grid (`FII/DII Data`, `OptionsDesk`, `IPO Decode`, `TradeBook`, `FundaDesk`, `Investology`, `ChartBook`, plus `Scanner Pro` marked *Returning soon*), **4 Learning Resources** links (`NISM Exams`, `Learn options`, `Technical Analysis`, `Trading Guides`), and creator/SEBI disclaimer card.

---

## Settings

### 29. Broker Settings — `/broker-settings`
**Source**: [src/pages/BrokerSettings.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/BrokerSettings.tsx)

Central control panel for **41 Indian broker adapters**, encrypted browser credential vault, per-session PIN/TOTP login, live feed diagnostics, real-money order safety switch, and offline IndexedDB market database management.

- **Security Notice**: Explains browser-only storage, `127.0.0.1` local proxy forwarding, and strict policy of never saving passwords, PINs, MPINs, or TOTP secrets.
- **Key Storage Vault (`StorageCard`)**: 4 states (`No keys saved`, `Session only`, **`Encrypted on this device`** via AES-GCM 256-bit / PBKDF2-SHA256 310,000 rounds, or legacy unencrypted); `Unlock`, `Encrypt with passphrase` (min 8 chars), `Use session-only storage`, `Lock now`, and `Delete all keys`.
- **Active Broker Card (`BrokerKeysCard.tsx`) & Data Sources Health (2-col)**:
  - Active broker card (defaults to Kotak Neo): monogram, `Verified live` (Dhan) / `Beta` badge, docs link, capability row, masked key, edit/show-hide credential inputs, **`Log in / Log out`**, `Set active`, `Test`, `Remove`.
  - **Data Sources Health**: Live status dots & timestamps for **Local proxy**, **Kotak Neo API & Session** (or **Dhan API & live feed**), **NSE India**, and **Yahoo Finance** with `Test` buttons.
- **Session Login Dialog (`BrokerSessionLoginDialog.tsx`)**: Memory-only masked prompt for password/PIN/MPIN + 6-digit TOTP; immediately wipes secrets after requesting a session token (never saves `refreshToken`).
- **Live Trading Switch (`LiveTradingToggle.tsx`)**: Off by default; gates real-money execution in **1Cliq Trade** via Dhan. First enable requires acknowledging a real-money warning checkbox (`optionsdesk_live_trading_ack`).
- **Broker Directory (`BrokerDirectory.tsx`, `BrokerCapabilityMatrix.tsx`)**: Search, sign-in method filter, capability filter, `Saved only` toggle, and **`Capability matrix` / `Connect` cards** views covering all **41 brokers** (Dhan verified live + 40 Beta adapters including Kotak Neo, Zerodha, Angel One, Upstox, Fyers, Flattrade, Shoonya, 5paisa, Groww, ICICI Direct, HDFC Securities/Sky, Motilal Oswal, etc.).
- **Market Database Manager (`DatabaseManager.tsx`)**: Offline IndexedDB storage stats (`Instruments`, `Prices`, `Candle charts`), 4-phase **Download / Update database** & `Clear` buttons, browser quota bar (`Persistent` / `Best effort`), and **Option-chain snapshots** controls (`Remove older than 30 days`, `Compact old days`, `Clear snapshots`).
- **Chart Data Downloader (`ChartDataDownloader.tsx`)**: Bulk OHLCV download into IndexedDB (Yahoo Finance → Dhan fallback) across `1D`–`1Y` and `1m`–`Daily`, searchable symbol picker (`All`/`Indices`/`None`), progress bar, `Stop after this symbol`, per-symbol CSV, and **`Export all CSV`**.

---

## Fallback

### 30. Not Found (404) — `*`
**Source**: [src/pages/NotFound.tsx](file:///c:/Users/parsh/OneDrive/Documents/PK%20AlgoDesk%20Options%20Terminal/src/pages/NotFound.tsx)

Smart recovery page shown for unmatched URLs inside `DashboardLayout`. Displays the mistyped path, suggests up to **3 closest matches** (checking `LEGACY_REDIRECTS` first, then Levenshtein edit distance across titles/paths/keywords; falls back to Dashboard, Option Chain, and Strategy Builder), offers **`Go back`** / **`Back to home`**, and reminds users of the `g <letter>` shortcuts.

---

## Appendix: Legacy Redirects (`src/lib/routes.ts`)

Old or guessable paths automatically redirect (preserving `?query` and `#hash`):

- `/home`, `/dashboard` → `/`
- `/greeks`, `/chain` → `/option-chain`
- `/oi`, `/oi-analysis/trending-oi`, `/oi-analysis/strike-analysis`, `/oi-analysis/delta-tracker` → `/oi-analysis`
- `/strategy`, `/strategies` → `/strategy-builder`
- `/positions`, `/portfolio` → `/position-tracker`
- `/paper` → `/paper-trading`
- `/settings`, `/broker` → `/broker-settings`
- `/max-pain`, `/pcr` → `/max-pain-pcr`
- `/gamma` → `/gex`
- `/fii-dii` → `/participants`
- `/iv` → `/volatility`
- `/0dte` → `/expiry-day`
- `/scanner` → `/screener`
- `/straddle` → `/straddles`
- `/backtester` → `/backtest`
- `/trade-journal` → `/journal`
- `/calendar` → `/events`
- `/rollover` → `/futures`
- `/alert` → `/alerts`
- `/more`, `/products` → `/ecosystem`
- `/1cliq`, `/oneclick`, `/one-click` → `/one-cliq`
- `/order-book` → `/orders`
