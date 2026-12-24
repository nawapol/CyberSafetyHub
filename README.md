# CyberSafetyHub

Static website (TH/EN), 10 guides in each language, one browser tool. No build step.

## v2.0 — Navy & Cyan theme
- Look: `style-v20.css`, `ui-v20.js`, `theme-v20.js`, `icons-v20.svg`, `logo-v20.svg` and fonts in `/fonts` (Manrope, Anuphan — OFL)
- Home: "spot the risk" exercise with three simulated situations based on the guides (`ui-v20.js`)
- Unchanged: `app-v1.js` (search, pagination, password generator), `_headers`, sitemap, robots, favicons, canonical/hreflang, Google verification tag

## Cloudflare Pages
- Project: cyber-safety-hub
- Production branch: main
- Framework: None
- Build command: blank
- Build output directory: public
- Root directory: blank
- URL: https://cyber-safety-hub.pages.dev/

## Analytics
Cloudflare Pages Metrics > Web Analytics.

Run locally: python -m http.server 8000 --directory public
