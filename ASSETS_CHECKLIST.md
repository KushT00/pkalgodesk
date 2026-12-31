# PK AlgoDesk — Visual Assets Checklist & Replacement Guide

## Already Included & Wired

| Asset | Path | Source |
|---|---|---|
| PK AlgoDesk Grid Monogram | `public/brand/pk-algodesk-grid.png` | Copied from `new PK algodesk logo.png` |
| Options Terminal Squircle Icon | `public/brand/options-terminal-icon.png` | Copied from `option terminal favicon.png` |
| Algo Stack `AS` Monogram | `public/brand/algo-stack-icon.png` | Copied from `Square Standalone AS Monogram...png` |
| Default Open Graph Social Banner (`1200×630` style) | `public/og/og-default.jpg` | Generated (zero text) |
| 3D Volatility Surface Fallback Poster | `public/brand/hero-vol-fallback.jpg` | Generated (zero text) |
| GEX Gamma Walls Blog Cover | `public/blog/gex-gamma-walls.jpg` | Generated (zero text) |
| 0DTE Expiry Decay Blog Cover | `public/blog/expiry-0dte-decay.jpg` | Generated (zero text) |
| Indian F&O Taxes Blog Cover (Light Editorial) | `public/blog/indian-fno-taxes.jpg` | Generated (zero text) |
| FII / DII Positioning Blog Cover | `public/blog/fii-dii-positioning.jpg` | Generated (zero text) |
| Browser Encryption Vault Blog Cover | `public/blog/browser-encryption-vault.jpg` | Generated (zero text) |
| Backtest Reality Blog Cover | `public/blog/backtest-reality.jpg` | Generated (zero text) |
| Existing 4 Blog Covers + Pitch Video | `public/assets/*` | Copied from `assets/*` |

## Optional Assets You Can Add / Replace Later

| # | Target Path | Size / Format | Notes & Copy-Paste Prompt |
|---|---|---|---|
| 1 | `public/brand/pk-algodesk-lockup-dark.png` & `-light.png` | `1600×400` RGBA | *Flat horizontal vector logo lockup on transparent background: PK monogram (white/obsidian + #E85D22 diagonal K stroke) next to bold Plus Jakarta Sans text "PK AlgoDesk" and wide-tracked subtitle "QUANT SYSTEMS".* |
| 2 | `public/brand/options-terminal-lockup-dark.png` & `-light.png` | `1600×450` RGBA | Copy `public/logo-dark.png` & `public/logo-light.png` straight from your Options Terminal repo (`stylebibleofoptionterminal.md` §10). |
| 3 | `public/brand/algo-stack-icon-orange.png` | `1024×1024` RGBA | *Minimal rounded squircle app icon in solid Signal Orange #E85D22 containing a centered crisp white stacked geometric "AS" monogram matching the obsidian AS avatar, flat vector, no shadows.* |
| 4 | `public/team/parshva-shah.webp` & `kush-tejani.webp` | `800×800` (1:1) | Real founder portraits on a clean `#1E1F22` dark neutral backdrop. Currently rendered with sleek monochrome `PS` / `KT` monogram cards. |
| 5 | `public/shots/ot-option-chain-dark.webp`, `ot-gex-dark.webp`, `ot-strategy-builder-dark.webp`, `ot-backtester-dark.webp`, `ot-one-cliq-dark.webp` | `1920×1200` (16:10) | Real screenshots from your running Options Terminal to replace the interactive sample-data preview cards inside `src/components/terminal/TerminalPeek.tsx` if desired. |
