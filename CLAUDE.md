# Florida Central Vac website: house rules

- Live at floridacentralvac.com, hosted on GitHub Pages from `main`. Plain HTML, CSS and JavaScript. No build step, frameworks or trackers.
- Work on a branch and open a pull request. Bill reviews and merges it. Never push to `main`.
- Never edit or delete `CNAME`. It connects the domain.
- Keep it simple and direct. Before adding a section, ask what can be cut.
- Look and voice follow the Florida Central Vac design system: https://claude.ai/artifact/QnYpAeKX21dqCPL3iiA48Z. Read it before any visual or copy change. Its values live in `:root` in `css/styles.css`.
- Hover motion matches tayloredsuccessmanagement.com, at Bill's request. This overrides the design system's "hover changes color only" and "no shadows" rules, for hover only. Always respect `prefers-reduced-motion`.
- Central vac repair, updates and service only. No new installs. Handy work stays one short "ask us" line.
- Service area: up to about 90 minutes from West Melbourne. Melbourne and the Space Coast lead. Never say South Florida. The town list on the page, in the structured data and on the Google profile must match.
- Call or text (609) 703-8404 is the main action. The quote form is off until its email inbox exists.
- Say "over 30 years" of experience, never "the most experience". Do not mention licensing or insurance.
- Never publish a guessed fact or a placeholder phone number. Leave it out and say so in the pull request.
- No em dashes in visible text.
- Structured data in `index.html` must match what the page says. Keep the title, description and canonical link. Update `sitemap.xml` when pages change.
