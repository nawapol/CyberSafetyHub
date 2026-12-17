# CyberSafetyHub v1.0

Static website (TH/EN), 7 guides in each language, one browser tool.

## Cloudflare Pages
- Project: cyber-safety-hub
- Production branch: main
- Framework: None
- Build command: blank
- Build output directory: public
- Root directory: blank
- Planned URL: https://cyber-safety-hub.pages.dev/ (confirm actual project URL before submitting sitemap; if different replace the base in all HTML, robots.txt and sitemap.xml).

## Search Console
Add URL-prefix property https://cyber-safety-hub.pages.dev/, select HTML tag method. Existing user-provided Google verification tag is included in both homepages; verify it matches your current account. Submit sitemap.xml only after production deploy, inspection and correct canonical URLs. Indexing is not guaranteed.

## Analytics
Use Cloudflare Pages Metrics > Web Analytics > Enable, then redeploy if required. Do not add advertising until policies and content readiness are reviewed.

Run locally: python -m http.server 8000 --directory public
