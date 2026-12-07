# Fat to Fit — 100-Day Challenge website

Astro + Tailwind CSS. One page plus Terms and Privacy. Every button opens WhatsApp.

## Run locally
npm install
npm run dev        # http://localhost:4321

## Deploy on Vercel
1. Push this folder to a new GitHub repo.
2. vercel.com → Add New → Project → import the repo. Vercel detects Astro; keep the defaults.
3. After the first deploy, add your domain in Project → Settings → Domains.
4. Put the real domain in `astro.config.mjs` (`site:`), so the WhatsApp/Instagram share image works.

## Where to change things
- Name, WhatsApp number, Instagram, WhatsApp message: `src/consts.ts`
- All page text, prices, FAQ: `src/pages/index.astro`
- Colours and fonts: `src/styles/global.css`
- Photos: `public/img/` · Reel: `public/video/`
