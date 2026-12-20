# w1zxt — Portfolio

Personal portfolio site for Python tools, Telegram bots and automation.

**Live site:** https://w1zxt.github.io/

## Pages

- `index.html` — bilingual portfolio and selected projects.
- `services.html` — services, pricing guidance and work process.
- `assets/favicon.svg` — site icon.

## Featured repositories

- [Telegram Order Bot](https://github.com/w1zxt/telegram-order-bot) — demo storefront built with aiogram and SQLite.
- [Stream Question Bot](https://github.com/w1zxt/stream-question-bot) — collects stream questions, filters exact duplicates and notifies a host.
- [Telegram File Gate](https://github.com/w1zxt/telegram-file-gate) — checks channel membership before file or link delivery.
- [Discord Ticket Bot](https://github.com/w1zxt/discord-ticket-bot) — private support channels and staff controls.
- [CSVFixer](https://github.com/w1zxt/csvfixer) — local CSV/XLSX cleanup with CLI and Streamlit UI.
- [Excel Merge](https://github.com/w1zxt/excel-merge) — combines XLSX workbooks with matching headers.
- [PDF Toolbox](https://github.com/w1zxt/pdf-toolbox) — local PDF merge and page extraction.
- [Minecraft Config Doctor](https://github.com/w1zxt/minecraft-config-doctor) — offline YAML diagnostics for Minecraft plugin configs.

## Publish with GitHub Pages

This is a static website. In the repository settings, open **Pages** and select **Deploy from a branch**, branch `main`, folder `/(root)`. The special user-site repository name `w1zxt.github.io` maps to the site URL above.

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

## Юридические страницы

- `/privacy/` и `/terms/` опубликованы как неиндексируемые проекты с незаполненными реквизитами. Они не подтверждают соблюдение закона или регистрацию оператора.
- Сайт не подключает аналитику, не устанавливает собственные cookie и не содержит встроенных форм. Единственная запись в `localStorage` запоминает закрытие уведомления. GitHub Issues — публичная внешняя площадка, не канал передачи персональных данных.
- Перед запуском формы, оплаты или аналитики уточните с законным представителем и профильным специалистом, кто является оператором и исполнителем. Проверьте основания обработки, требования к уведомлению Роскомнадзора, локализации, трансграничной передаче, защите и хранению данных. Возможное согласие оформляется отдельно от политики и соглашения, с незаполненной по умолчанию галочкой и фиксацией версии согласия. Не запрашивайте лишние данные.
