# HappyDent Family Dental Care

Website for HappyDent Family Dental Care (ಹ್ಯಾಪಿ ಡೆಂಟ್ ಕ್ಲಿನಿಕ್), Laggere, Bengaluru.
Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build` followed by `npm start` serves the production version.

## Deploy to Cloudflare

`npm run build:static` writes a static site to `out/`, which Cloudflare Workers serves as static assets.
Set `NEXT_PUBLIC_SITE_URL` to the live address first. The demo is hidden from search engines;
build with `ALLOW_INDEXING=1` once the clinic approves the site.

## Edit the content

| What | Where |
| --- | --- |
| Phone, address, map, rating, hours, dentist, reviews | `src/content/site.ts` |
| Services (cards, pages, form options, footer) | `src/content/services.ts` |
| Colours and type sizes | `src/app/globals.css` |
| Photos | `public/images` |

## To confirm with the clinic before launch

- [ ] Opening time and working days (`site.hours`; only the 8:30 PM closing time was supplied)
- [ ] The list of treatments (`services.ts`; all ten are proposed)
- [ ] A portrait of Dr. Vinutha (`site.doctor.portrait`)
- [ ] Photos of the clinic itself, to replace the representative stock photos
- [ ] The map pin and directions open the right listing
- [ ] The current Google rating and review count
- [ ] The domain (`NEXT_PUBLIC_SITE_URL`; switches on the sitemap and absolute share links)

## Notes

- The booking form sends nothing to a server. It opens WhatsApp with the message filled in, and the clinic confirms by reply.
- The rating is not in the structured data because Google does not allow a business to mark up reviews of itself.
- Photos are from Pexels and Unsplash under their free licences. The people shown are models, not patients or staff.
