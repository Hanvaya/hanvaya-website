# HANVAYA Projects website
Next.js (App Router) + TypeScript. Node 20+.

## Run
`npm install`, copy `.env.example` to `.env.local`, then `npm run dev`.

## Structure
app/ (routes, API, styles) · components/ui.tsx · lib/content.ts (all copy and projects) · public/ (logo, images)

## Brand
Navy #0E1B2C, gold #B8995A, ivory #F6F2E9, stone #8C8A84, green #59684F. Marcellus headings, Instrument Sans text.
Mark: two boundary pillars joined by land contours, forming an H.

## Configure
- ENQUIRY_WEBHOOK_URL: receives each enquiry as JSON (CRM, Zapier, Make). Until set, forms say the enquiry was not sent.
- NEXT_PUBLIC_WHATSAPP: digits with country code. Button stays hidden until set.
- NEXT_PUBLIC_MAP_EMBED_URL: Google Maps embed URL.
- NEXT_PUBLIC_SITE_URL: live domain.
- Images: add licensed JPGs to public/images named hero, layout, farm, residential, aerial, invest, sales, partner, infra, about, plan, landscape, progress.

## Deploy
Push to GitHub, import into Vercel, add the variables, deploy. Or on any Node host: `npm run build && npm start`. Rebuild after changing variables.

## Before launch
- Fill every [placeholder] and replace or remove demo projects.
- Legal review of privacy, terms, RERA disclosures and farm land wording.
- Add rate limiting or CAPTCHA to the enquiry API.
- Test on real phones.
