# Tech Domination website (Next.js)

Next.js (App Router) + TypeScript + Tailwind CSS + GSAP + Lenis.

## Run
```
npm install
cp .env.local.example .env.local   # then fill in real WhatsApp / email / social links
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content
- `lib/site.ts` has everything: contact details, services, projects, process, FAQs.
- Project thumbnails are drawn placeholders. Put real screenshots in `public/work/` and set `image: "/work/name.jpg"` (and `url`) on the project in `lib/site.ts`.
- Brand files are in `public/brand/`, favicon is `app/icon.svg`, social share image is `public/og.png`.

## Before going live
1. Add real WhatsApp number, email, Instagram, Facebook in `.env.local`.
2. Confirm you are allowed to show each client project, and the "React Native" claim on the app service.
3. Deploy on Vercel, connect techdomination.in.
4. Add the site in Google Search Console and submit `https://techdomination.in/sitemap.xml`.
5. Link the website from your Google Business Profile, Instagram and Facebook page.
