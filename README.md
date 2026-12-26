# ARCHVIORA website (Next.js, TypeScript)

## Run
Install Node.js 20+, open this folder in VS Code, then: `npm install`, `npm run dev` (http://localhost:3000). Production: `npm run build && npm start`.

## What's new in this version
- Louver-blade hero: blades open on load over the façade film and close as you scroll (`components/Hero.tsx`). The blade count and opening angle are `N` and `OPEN` at the top of that file.
- Profiles drawn at a common scale, with dimensions (`components/Profile.tsx`, `components/ProfileStrip.tsx`). Edit the sections in `PROFILES`.
- Finish selector that repaints a baffle ceiling (`components/FinishSelector.tsx`).
- Type is Archivo (variable width), self-hosted through `@fontsource-variable/archivo`, so no Google Fonts request.
- All imagery in `public/media` was generated with Google Flow for this site. It is illustrative: it does not show completed ARCHVIORA projects, and the site says so where it matters.

## Email
Copy `.env.example` to `.env.local` and fill SMTP settings from your mail provider. Until then the form says nothing was sent.

## Deploy (Vercel)
1. Push to a Git repository and import it in Vercel. Add the environment variables and redeploy.
2. In Project > Domains add `archviora.com` and `www.archviora.com`.
3. At your DNS provider create the A record (apex) and CNAME (www) exactly as Vercel shows. Do not change MX records, or email may stop.
4. HTTPS certificates are issued automatically once DNS resolves. Send a test enquiry.

## Update content
Products: `data/products.ts` (the `media` map at the bottom links each product to its image and section drawing). Images and videos: `public/media`. Files: `public/downloads`. Logos: `public/brand`.

## Pending company information
Confirmed specifications; 135C, 210C, 200F, SL profile data; lay-in GI thickness; stainless steel availability; phone/WhatsApp; postal address; hours; own project photos; datasheets and CAD; legal review of privacy and terms. The downloadable catalogue PDF still contains third-party reference photos and should be replaced before public launch.

## Limits
The rate limit is in-memory (per server instance); add CAPTCHA or a shared store if spam appears. Uploads are type-checked but not virus-scanned.
