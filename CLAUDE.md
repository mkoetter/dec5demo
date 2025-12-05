# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Start the development server (runs on http://localhost:3000)
node server.js
```

No build step required. No npm dependencies.

## Architecture

This is a minimal two-file cryptocurrency price tracker:

- **index.html** - Single-page application with embedded `<script>` and `<style>` tags
- **server.js** - Zero-dependency Node.js static file server

### External Dependencies (CDN)
- Tailwind CSS - utility-first styling
- DaisyUI - UI component library (use dark theme)
- Sparkline library - for 7-day price charts

### Data Source
CoinGecko API (free, no key required):
```
https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&sparkline=true
```

Rate limit: ~10-30 calls/minute. App auto-refreshes every 60 seconds.

## Code Style

- Modern ES6+ JavaScript (const/let, arrow functions, template literals)
- Semantic HTML elements
- DaisyUI component classes (btn, card, input, modal, etc.)
- Comments for major sections
- Centralized styles over inline CSS

## Specification

See `docs/crypto-tracker-prompt.md` for complete feature requirements and implementation details.
