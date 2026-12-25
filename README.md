# Integrated Retail Knowledge Base (public site)

Docusaurus site published to GitHub Pages at
https://integrated-retail.github.io/KB-Test/.

Articles under `docs/kb/` are **generated, not hand-written** — they're
synced from the internal GLPI knowledge base (only articles flagged FAQ with
public/root-entity visibility are included, same rule the GLPI Knowledge Hub
plugin uses for anonymous visitors). Anything outside `docs/kb/` (like
`docs/intro.mdx`) is safe to hand-edit.

## Syncing content from GLPI

1. On the GLPI server, export eligible articles as JSON (id, name, answer,
   category). See the SQL query in `scripts/glpi-export-query.sql`.
2. Copy the resulting JSON file to this machine.
3. Run:
   ```bash
   npm run sync -- path/to/export.json
   ```
   This regenerates everything under `docs/kb/` from the export (existing
   files there are replaced; nothing else is touched).
4. Review the diff (`git status` / `git diff`), then commit.

## Local development

```bash
npm install
npm run start
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

Every push to `main` runs `.github/workflows/deploy.yml`: build, check, deploy,
then a look at the live site. It uses the token that GitHub gives to each run,
no personal token. In **Settings > Pages** the source must be **GitHub Actions**.

**Run workflow** builds and checks a branch but never deploys. To publish an
earlier version again, open its run for `main` and choose **Re-run all jobs**.
