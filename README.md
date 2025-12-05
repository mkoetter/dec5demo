# Crypto Tracker

A cryptocurrency price tracker displaying the top 10 coins by market cap. Built with vanilla JavaScript, Tailwind CSS, and DaisyUI.

![Dark Theme](https://img.shields.io/badge/theme-dark-1a1a2e)
![Light Theme](https://img.shields.io/badge/theme-light-f5f5f5)

## Features

- **Live Price Data** - Top 10 cryptocurrencies by market cap from CoinGecko API
- **7-Day Sparklines** - SVG charts showing price trends
- **Auto-Refresh** - Data updates every 60 seconds
- **Theme Toggle** - Light/dark mode with localStorage persistence
- **Responsive Design** - Card grid adapts from 1-4 columns
- **Zero Dependencies** - No npm packages, just vanilla JS

## Quick Start

```bash
# Start the server
node server.js

# Open in browser
open http://localhost:3000
```

## Project Structure

```
├── index.html    # Single-page application (HTML + CSS + JS)
├── server.js     # Static file server (zero dependencies)
├── CLAUDE.md     # Claude Code instructions
└── README.md     # This file
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Vanilla JS | Application logic |
| Tailwind CSS | Utility-first styling (CDN) |
| DaisyUI | UI components (CDN) |
| CoinGecko API | Cryptocurrency data |

## API Reference

**Endpoint:**
```
https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&sparkline=true
```

**Rate Limit:** ~10-30 requests/minute (no API key required)

**Response Fields Used:**
- `name`, `symbol`, `image` - Coin identity
- `current_price` - Current USD price
- `price_change_percentage_24h` - 24h change (%)
- `market_cap`, `market_cap_rank` - Market capitalization
- `sparkline_in_7d.price` - 7-day price history

## Customization

### Change Refresh Interval

In `index.html`, modify:
```javascript
const REFRESH_INTERVAL = 60000; // milliseconds
```

### Change Number of Coins

Modify the API URL `per_page` parameter:
```javascript
const API_URL = '...&per_page=20&sparkline=true';
```

### Change Default Theme

In `index.html`, modify the `getSavedTheme` function:
```javascript
return localStorage.getItem(THEME_KEY) || 'light'; // Change 'dark' to 'light'
```

## License

MIT
