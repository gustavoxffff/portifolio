# Quick Task 260728-ghb: Fix Cloudflare Pages deploy

**Description:** Cloudflare Pages deploy failed because `wrangler versions upload` expects a Worker entry-point. This is a static site — need wrangler.jsonc to configure it for static assets.

## Tasks

1. **Create wrangler.jsonc**
   - Set `assets.directory` to `./dist`
   - Compat date: 2026-07-28

2. **Commit and push**
   - Stage wrangler.jsonc
   - Push to feat/populate-real-data branch
