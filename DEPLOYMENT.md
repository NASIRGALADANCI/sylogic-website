# SyLogic Corporate Website — Deployment & Hosting Guide

All paths in this site are strictly relative (`./styles.css`, `./data.js`, `./app.js`, `./assets/...`), so it deploys instantly with **zero build steps** on Cloudflare Pages, Vercel, Netlify, GitHub Pages, or Firebase Hosting.

---

## 1. Add Your Local Media Assets
Drop your two production media files into the `assets/` folder:
- `assets/sylogic-logo.png` (automatically replaces the fallback vector logo in the header)
- `assets/LATEST TSARO AD 1210.mp4` (automatically activates playback in the App Portfolio spotlight and Tsaro modal)

---

## 2. Preview Locally
From inside `sylogic-website/`:
```powershell
npx serve .
```
Open the local URL printed by `serve` (usually `http://localhost:3000`) to test all 5 navigation tabs, footer pages, modals, forms, and Tsaro video playback.

---

## 3. Push to GitHub
```powershell
git init
git add .
git commit -m "Initial SyLogic corporate website"
git branch -M main
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/sylogic-website.git
git push -u origin main
```

---

## 4. Deploy Live with Free Automatic SSL

### Option A: Cloudflare Pages (Recommended — Fastest Global CDN + Free SSL)
1. Push your repo to GitHub (Step 3), or deploy directly via Wrangler CLI:
   ```powershell
   npx wrangler pages deploy . --project-name sylogic-website
   ```
2. In the Cloudflare Pages dashboard, open **Custom domains** and bind either:
   - A subdomain of your existing site: **`sylogic.systsengineering.com`** (add a `CNAME` record pointing `sylogic` -> `<your-project>.pages.dev` in your `systsengineering.com` DNS), **OR**
   - A standalone domain such as **`sylogic.tech`** or **`sylogic.com.ng`**.

### Option B: Vercel (Uses `vercel.json`)
```powershell
npx vercel login
npx vercel --prod
```
Bind your custom domain inside **Vercel Project Settings -> Domains** (automatic HTTPS SSL included).

### Option C: Netlify (Uses `netlify.toml`)
```powershell
npx netlify-cli login
npx netlify-cli deploy --prod --dir .
```
Bind your custom domain under **Domain management** in Netlify (automatic Let's Encrypt SSL included).

### Option D: Firebase Hosting (Uses `firebase.json`)
```powershell
npx firebase-tools login
npx firebase-tools use --add
npx firebase-tools deploy --only hosting
```

### Option E: GitHub Pages (Uses `.github/workflows/deploy.yml`)
1. Push to `main`.
2. In GitHub: **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.
3. Your site publishes automatically with HTTPS and supports custom domains.

---

## 5. Connect from `https://www.systsengineering.com/`
Once SyLogic is live, open `SYSTS_REDIRECT_SNIPPET.html`, replace `https://YOUR-SYLOGIC-DOMAIN.com` with your live SyLogic URL (e.g., `https://sylogic.systsengineering.com` or `https://sylogic.tech`), and paste that section onto `https://www.systsengineering.com/`.
