# Florida Central Vac website: house rules

- Live at floridacentralvac.com, hosted on GitHub Pages from `main`. Plain HTML, CSS and JavaScript. No build step, frameworks or trackers.
- Work on a branch and open a pull request. Bill reviews and merges it. Never push to `main`.
- Never edit or delete `CNAME`. It connects the domain.
- Keep it simple and direct. Before adding a section, ask what can be cut.
- Look and voice follow the Florida Central Vac design system: https://claude.ai/artifact/QnYpAeKX21dqCPL3iiA48Z. Read it before any visual or copy change. Its values live in `:root` in `css/styles.css`.
- Sections use tighter spacing than the design system (`space-6` on wide screens, `space-5` on phones) because Bill asked to optimize space. Keep blocks even and symmetrical.
- Hover motion matches tayloredsuccessmanagement.com, at Bill's request. This overrides the design system's "hover changes color only" and "no shadows" rules, for hover only. Always respect `prefers-reduced-motion`.
- Central vac repair, updates and service only. Never offer new installs, and leave out any line saying they are not offered (Bill's request). Handy work stays one short "ask us" line.
- Service area: the Melbourne area, Space Coast, Treasure Coast and Orlando, up to about 90 minutes from West Melbourne. Melbourne leads. Never say South Florida. The towns on the page and in the structured data must match, and all of them belong on the Google profile too.
- Based in West Melbourne, FL. Publish the town and state only. The street address is private and never goes in this public repository.
- Call or text (609) 703-8404 is the main action. The quote form is off until its email inbox exists.
- Say "over 30 years" of experience, never "the most experience". Do not mention licensing or insurance.
- Never publish a guessed fact or a placeholder phone number. Leave it out and say so in the pull request.
- No em dashes in visible text.
- Structured data in `index.html` must match what the page says. Keep the title, description, canonical link and share tags. Update `sitemap.xml` (and its `lastmod` date) when pages change.
- Every fact a customer or an AI assistant needs stays as plain text in the HTML, not in an image or a script. Never block search or AI crawlers in `robots.txt`.
- An "update" can include replacing the main power unit.
