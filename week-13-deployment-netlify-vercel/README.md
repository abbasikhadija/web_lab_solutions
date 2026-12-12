# Week 13 — Deploying to Netlify and Vercel (solutions)

`portfolio/` is the homework: a React homepage (header, nav, 3 sections, footer,
responsive, image with alt) with `netlify.toml` ready.

## Activity A — push to GitHub
```bash
cd portfolio
npm install
npm run build              # must pass before you deploy
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/sultanshahdev/portfolio.git   # create the empty repo on github.com first
git push -u origin main
```
`.gitignore` already excludes `node_modules` and `dist`.

## Activity B — deploy from GitHub
**Vercel:** vercel.com → Add New → Project → Import the repo → it detects Vite
(build `npm run build`, output `dist`) → Deploy → Settings → Domains to rename.

**Netlify:** netlify.com → Add new site → Import an existing project → GitHub →
pick repo → build `npm run build`, publish `dist` → Deploy →
Site settings → Change site name → `sultan-portfolio.netlify.app`.

| Project type | Build command | Publish directory |
|---|---|---|
| Plain HTML/CSS/JS | (empty) | `.` |
| Vite React | `npm run build` | `dist` |

## Activity C — push a change, watch it go live
Edit `src/components/Footer.jsx`, then:
```bash
git add . && git commit -m "Update footer" && git push
```
The host gets a webhook from GitHub, rebuilds, and the live URL updates. No manual upload.

## Homework checklist
- [x] Semantic header, nav, main, footer · 3 sections · responsive · `alt` text
- [ ] Make **3+ commits** as you work (e.g. "Add header", "Add projects", "Make responsive")
- [ ] Add your live URL to this README after deploying

## Viva points
- **Continuous deployment**: push to `main` → host builds → files go to a CDN with HTTPS.
- **Preview deploys**: push a branch / open a PR → temporary URL; production is unchanged until merge.
- **Blank white page** → wrong publish directory. **404 on refresh** → missing SPA redirect rule.
- **"Module not found" only on the server** → filename case mismatch (Linux is case-sensitive).
- **Never commit `.env`**; set env vars in the dashboard. `VITE_` variables end up in client JS, so they are not secret.
- Test the production build locally: `npm run build && npm run preview`.
