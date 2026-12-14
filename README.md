# Nandhini K: Freelance Developer Portfolio

React 18 + Vite + React Router, with Vercel serverless functions in `/api` for the contact form (Resend) and admin sign-in.

## Where to change things
| What | File |
|---|---|
| Name, phone, email, WhatsApp, LinkedIn, GitHub, resume path, About text, skills, services | `src/config/site.js` |
| Projects (links, status, descriptions) | `src/data/projects.js` |
| Profile photo | replace `public/profile.jpg`, `profile.webp`, `profile-sm.jpg`, `profile-sm.webp` |
| Project screenshots | put images in `public/projects/` and change `image` in `projects.js` |
| Colours and layout | `src/styles.css` (variables at the top) |

**To do before publishing**
1. **Vasantha Mayil**: fill in the real details in `src/data/projects.js` (what it is, the problem, features, technologies, your role, screenshots, and live/GitHub links only if they exist). Empty fields are hidden automatically. Put images in `public/projects/vasantha-mayil/`.
2. **Confirm your WhatsApp number.** The phone is `+91 9442555827` but the WhatsApp link you gave is `919442558827` (one digit different). The site currently uses the WhatsApp link you gave. Fix `whatsapp` in `src/config/site.js` if it is a typo.
3. Replace the drawn Elite Fitness / FraudShield previews with real screenshots (`image` in `projects.js`).
4. Add the Elite Fitness GitHub link (`repoUrl`) only if that repository exists and is public. Add the FraudShield live URL if one exists.
5. Add a resume PDF in `public/` and set `resumeUrl` in `site.js` (the button appears automatically).
6. After you know your domain: use the full URL for `og:image` in `index.html`, add `Sitemap:` to `public/robots.txt`.

## 1. Run locally (Windows PowerShell)
```powershell
cd path\to\portfolio
npm install
npm run dev
```
Open http://localhost:5173. The website runs, but `/api/*` does not run with `npm run dev`, so the contact form will show "not available here". To test the form and admin locally:
```powershell
npm install -g vercel
vercel dev
```
Copy `.env.example` to `.env.local` and fill it in first.

Production check: `npm run build` then `npm run preview`.

## 2. Set up Resend (contact form)
1. Sign up at https://resend.com (free plan is enough).
2. **API Keys → Create API Key** (permission: *Sending access*). Copy it once. It starts with `re_`.
3. **Testing without a domain:** keep `CONTACT_FROM_EMAIL=Portfolio Enquiries <onboarding@resend.dev>`. Resend only delivers this sender to the email address you signed up with, so sign up with `nandhunandhini1317@gmail.com` or the test will be rejected.
4. **Going live properly (recommended):** Resend → **Domains → Add Domain**, add the DNS records it shows at your domain registrar, wait for "Verified", then set `CONTACT_FROM_EMAIL=Portfolio <contact@yourdomain.com>`. Only then set `SEND_ACK_EMAIL=true` if you want visitors to get a thank-you email.

## 3. Environment variables
Names are in `.env.example`. **Locally:** `.env.local` (never upload it). **On Vercel:** Project → Settings → Environment Variables → add each one for Production (and Preview), then **redeploy**.

Required: `RESEND_API_KEY`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`. Optional: `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `SEND_ACK_EMAIL`.

## 4. Upload to GitHub
Do this in a **new repository or a new branch** so your live site is untouched until you've tested.
```powershell
git init
git add .
git commit -m "Upgrade portfolio"
git branch -M main
git remote add origin https://github.com/Nandhinisumathi/<new-repo-name>.git
git push -u origin main
```
`.gitignore` already excludes `.env*` and `node_modules`.

## 5. Deploy on Vercel
1. vercel.com → **Add New → Project** → import the repository.
2. Framework: Vite, build command `npm run build`, output `dist` (auto-detected).
3. Add the environment variables, then Deploy.
4. Vercel gives every deployment a preview URL. Test there first, then move your main domain/production to it.

## 6. Test the deployed contact form
1. Open `/contact`, submit an empty form → errors appear, nothing is sent.
2. Fill it correctly and send → "Message sent" appears **only** after Resend accepts the email.
3. Check your Gmail inbox (and Spam) for "New enquiry: …". Replying goes to the visitor.
4. If you see an error, open Vercel → Deployments → Functions/Logs → `/api/contact` for the exact Resend message (e.g. unverified domain).

## 7. Admin dashboard (`/admin/login`)
- The password is checked **on the server** against `ADMIN_PASSWORD`; the session is a signed, HTTP-only cookie.
- There is **no database**: enquiries arrive by email and are not stored. Project edits in the admin are *drafts in your browser's localStorage* (not secure, not shared). Use **Copy as code** and paste into `src/data/projects.js` to publish.
- For real enquiry/project management you need a database (Supabase, MongoDB Atlas or Vercel Postgres) and admin API routes that call `isAuthenticated(req)` from `api/_lib/auth.js`.
- The rate limiter is in-memory, so it's best-effort on serverless. Use Upstash Redis for strict limits.


## Velora Boutique (added)
A full-stack e-commerce project showcased as a case study. Data lives in `src/data/projects.js` (id `velora-boutique`); images in `public/projects/velora-boutique/`. It uses the optional `sections` and `screenshotsHeading` supported by `CaseStudy.jsx`. It is deployed on Vercel; `liveUrl` and `repoUrl` hold the confirmed links. The images are the project's own generated artwork, not screenshots: replace them with real screenshots when available.

## Project screenshots
Project cards show real screenshots. Put one file per project at `public/projects/<project-id>/screenshot.jpg` (16:10, ideally 1600x1000): `vasantha-mayil`, `elite-fitness`, `fraudshield`, `velora-boutique`. Until a file exists, that card shows a plain title panel (never a placeholder image). Take the screenshots from the real running project, not mockups.
