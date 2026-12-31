export interface TerminalRouteItem {
  num: number;
  group: string;
  page: string;
  route: string;
  shortcut?: string;
  badge?: 'New' | 'Beta' | 'Hidden';
  summary: string;
  moduleSlug: string;
}

export const TERMINAL_GROUPS = [
  'All',
  'Markets',
  'Chain & OI',
  'Volatility',
  'Positioning',
  'Strategy',
  'Trade',
  'Portfolio',
  'Learn',
  'Settings',
] as const;

export const TERMINAL_ROUTES: TerminalRouteItem[] = [
  { num: 0, group: 'Markets', page: 'Global App Shell & Spotlight', route: '/*', shortcut: 'Ctrl/⌘+K', summary: 'Collapsible frosted sidebar, live session pill, IndexedDB snapshot recorder, alert engine, CVD toggle & command palette.', moduleSlug: 'calculators-journal-alerts' },
  { num: 1, group: 'Markets', page: 'Dashboard', route: '/', shortcut: 'G D', summary: '12 configurable sections, 4 trader presets (Scalper, Writer, Swing, Expiry), 8 workspaces, daily brief & breadth.', moduleSlug: 'fii-dii-futures' },
  { num: 2, group: 'Markets', page: 'Watchlist', route: '/watchlist', summary: 'Up to 12 lists & 300 symbols/list, ban status, tick flashes, 3M sparklines & slide-over price charts.', moduleSlug: 'fii-dii-futures' },
  { num: 3, group: 'Markets', page: 'Events Calendar', route: '/events', badge: 'New', summary: 'Results, RBI/FOMC macro, expiries, holidays & historical implied vs realised earnings straddle moves.', moduleSlug: 'volatility-analytics' },
  { num: 4, group: 'Chain & OI', page: 'Option Chain', route: '/option-chain', shortcut: 'G C', summary: 'Symmetric CE/PE table, 5 presets, 19 column toggles, Black-76 Greeks, CW/PW/FLIP markers, basket staging & CSV.', moduleSlug: 'option-chain' },
  { num: 5, group: 'Chain & OI', page: 'OI Analysis', route: '/oi-analysis', shortcut: 'G O', summary: '11 analysis tabs, OI heatmap, S/R walls, buildup quadrants, multi-expiry overlays & intraday session replay.', moduleSlug: 'oi-analysis' },
  { num: 6, group: 'Chain & OI', page: 'Max Pain & PCR', route: '/max-pain-pcr', badge: 'New', summary: 'Settlement payout curve, cross-expiry PCR suite, intraday PCR vs spot & 60-day drift history.', moduleSlug: 'oi-analysis' },
  { num: 7, group: 'Chain & OI', page: 'F&O Screener', route: '/screener', badge: 'New', summary: 'Universe scanner, 9 presets, custom 13-metric rules, MWPL ban tracker, rollover & block/bulk deals.', moduleSlug: 'oi-analysis' },
  { num: 8, group: 'Chain & OI', page: 'Expiry Day (0DTE)', route: '/expiry-day', badge: 'New', summary: 'Live straddle decay vs theory, 15:00–15:30 VWAP window, hero-zero screen & NIFTY vs SENSEX rules.', moduleSlug: 'option-chain' },
  { num: 9, group: 'Chain & OI', page: 'Straddles', route: '/straddles', badge: 'New', summary: 'Intraday rolling/fixed straddles, CE/PE legs, payoff scatter, multi-strike & EOD bhavcopy history.', moduleSlug: 'option-chain' },
  { num: 10, group: 'Chain & OI', page: 'Contract Detail', route: '/contract/:symbol/:expiry/:strike/:type', badge: 'Hidden', summary: 'Single-contract intraday LTP/OI/IV/Greeks charts, Level-1 spread check & multi-day bhavcopy table.', moduleSlug: 'option-chain' },
  { num: 11, group: 'Volatility', page: 'Volatility Suite', route: '/volatility', shortcut: 'G V', badge: 'New', summary: '9 tabs: IVR/IVP/VRP, Yang-Zhang RV, smile + SVI fit, term structure, vol cone, 2D surface & VIX regimes.', moduleSlug: 'volatility-analytics' },
  { num: 12, group: 'Positioning', page: 'Gamma Exposure (GEX)', route: '/gex', shortcut: 'G X', badge: 'New', summary: 'India seller-view & US dealer-model toggle, GEX/DEX/VEX/CEX bars, flip zone, hedging pressure & heatmap.', moduleSlug: 'gex-gamma-exposure' },
  { num: 13, group: 'Positioning', page: 'Options Flow', route: '/flow', shortcut: 'G F', badge: 'Beta', summary: 'Derived interval-flow tape, cumulative premium tide, unusual activity scanner & live NSE OI spurts.', moduleSlug: 'gex-gamma-exposure' },
  { num: 14, group: 'Positioning', page: 'FII / DII Positioning', route: '/participants', badge: 'New', summary: 'FII/DII/Pro/Client F&O OI gauge, Client vs FII mirror correlations, lead-lag scatter & cash flows.', moduleSlug: 'fii-dii-futures' },
  { num: 15, group: 'Positioning', page: 'Futures & Rollover', route: '/futures', badge: 'New', summary: 'UDiFF bhavcopy term structure, fair-value basis, carry p.a., 3-cycle rollover compare & T-5 tracker.', moduleSlug: 'fii-dii-futures' },
  { num: 16, group: 'Strategy', page: 'Strategy Builder', route: '/strategy-builder', shortcut: 'G S', summary: '10-leg payoff builder, Black-76 sliders, Monte-Carlo P50, SPAN/ELM margin, PNG share & heat table.', moduleSlug: 'strategy-builder-optimizer' },
  { num: 17, group: 'Strategy', page: 'Strategy Optimizer', route: '/optimizer', badge: 'New', summary: 'Web Worker scanner ranking liquid multi-leg structures by POP or ROI for your exact price target & budget.', moduleSlug: 'strategy-builder-optimizer' },
  { num: 18, group: 'Strategy', page: 'Backtester', route: '/backtest', badge: 'New', summary: 'EOD Web Worker backtester on NSE bhavcopy or sample data with VIX-regime splits, charges & drawdown.', moduleSlug: 'options-backtester' },
  { num: 19, group: 'Strategy', page: 'Calculators (8-in-1)', route: '/calculators', badge: 'New', summary: 'Dated 2026 STT charges, 16-scenario SPAN margin, sizing ladder, BS/B76 Greeks, IV solver, exercise STT & lots.', moduleSlug: 'calculators-journal-alerts' },
  { num: 20, group: 'Trade', page: '1Cliq Trade', route: '/one-cliq', shortcut: 'G T', badge: 'Beta', summary: '4-gate arming, 90s auto-disarm, F6/F7 panic exits, risk-engine lock & keyboard-first execution deck.', moduleSlug: 'one-cliq-paper-trading' },
  { num: 21, group: 'Trade', page: 'Orders', route: '/orders', badge: 'Beta', summary: 'Live Dhan order book polling every 15s with status badges and one-click resting order cancellation.', moduleSlug: 'one-cliq-paper-trading' },
  { num: 22, group: 'Portfolio', page: 'Position Tracker', route: '/position-tracker', shortcut: 'G P', summary: 'Tracked/Paper MTM, beta-weighted NIFTY delta, management hints, spot×IV scenarios & expiry settlement.', moduleSlug: 'one-cliq-paper-trading' },
  { num: 23, group: 'Portfolio', page: 'Paper Trading', route: '/paper-trading', badge: 'New', summary: 'Realistic sandbox with slippage, dated charges, daily loss kill-switch, beginner mode & ledger CSV.', moduleSlug: 'one-cliq-paper-trading' },
  { num: 24, group: 'Portfolio', page: 'Trade Journal', route: '/journal', badge: 'New', summary: 'Zerodha/Dhan/Upstox/Angel CSV import, FIFO matching, fee-drag curve, edge analytics & ITR-3 F&O turnover.', moduleSlug: 'calculators-journal-alerts' },
  { num: 25, group: 'Portfolio', page: 'Alerts Engine', route: '/alerts', badge: 'New', summary: '15 rule types across 4 categories, 14 one-click templates, snapshot logs, sound, browser & webhook channels.', moduleSlug: 'calculators-journal-alerts' },
  { num: 26, group: 'Learn', page: 'Learn (NISMExams)', route: '/learn', shortcut: 'G L', badge: 'New', summary: '7 paths, 16 lessons (120 min), 6 interactive simulators, 35 metric cards & 74-term glossary.', moduleSlug: 'calculators-journal-alerts' },
  { num: 27, group: 'Learn', page: 'Lesson Viewer', route: '/learn/:slug', badge: 'Hidden', summary: 'Interactive lesson reader with formulas, embedded simulators, quizzes (60% pass) & progress tracking.', moduleSlug: 'calculators-journal-alerts' },
  { num: 28, group: 'Learn', page: 'About Terminal', route: '/ecosystem', badge: 'Hidden', summary: 'Module overview, learning resources and educational SEBI disclosures.', moduleSlug: 'fii-dii-futures' },
  { num: 29, group: 'Settings', page: 'Broker Settings', route: '/broker-settings', summary: '41 Indian broker adapters, AES-GCM 256-bit local vault, memory-only TOTP login & IndexedDB downloader.', moduleSlug: 'one-cliq-paper-trading' },
];
