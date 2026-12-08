# w1zxt — Portfolio

Personal portfolio site for Python tools, Telegram bots and automation.

**Live site:** https://w1zxt.github.io/

## Pages

- \`index.html\` — bilingual portfolio and selected projects.
- \`services.html\` — services, pricing guidance and work process.
- \`assets/favicon.svg\` — site icon.

## Featured repositories

- [CSVFixer](https://github.com/w1zxt/csvfixer) — local CSV/XLSX cleanup utility with CLI and Streamlit UI.
- [Minecraft Config Doctor](https://github.com/w1zxt/minecraft-config-doctor) — offline YAML diagnostics for Minecraft plugin configs.
- [Telegram Order Bot](https://github.com/w1zxt/telegram-order-bot) — aiogram + SQLite storefront example.

## Publish with GitHub Pages

This is a static website. In the repository settings, open **Pages** and select **Deploy from a branch**, branch \`main\`, folder \`/(root)\`. The special user-site repository name \`w1zxt.github.io\` maps to the site URL above.

## Security notes

- The site is static: no login, password collection, payment form, database, API endpoint, cookies or visitor tracking.
- Translation strings are inserted with `textContent`; no HTML is injected from URL parameters or visitor input.
- A restrictive Content Security Policy is included in each page's `meta` tag. JavaScript is loaded from the same origin; external font loading has been removed.
- A `Referrer-Policy` meta tag limits referrer details when navigating to external sites.
- GitHub Pages does not expose custom response-header configuration. The meta CSP cannot set `frame-ancestors`, HSTS, `X-Frame-Options` or other server-only headers. If the site later handles accounts, forms, payments or sensitive data, move it behind a host/CDN that supports security headers and use a properly secured backend.

## Contact

- GitHub: https://github.com/w1zxt
- Project request: https://github.com/w1zxt/w1zxt.github.io/issues/new?template=project-request.yml

The showcased repositories are independent demonstration projects, not paid-client case studies or testimonials. The site deliberately avoids invented reviews and unsupported service claims.
