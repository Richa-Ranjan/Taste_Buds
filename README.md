# Taste Buds — Next.js migration

A TypeScript + Next.js App Router + Tailwind project built from the supplied Taste Buds HTML, images and menu PDFs. Existing brand colours, typography, page copy, navigation content, menu catalogue, gallery, chatbot and enquiry form markup are retained.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production: `npm run build` then `npm start`.

## Project layout

- `src/app/` — App Router, clean-path catch-all page, API route and global styles
- `src/components/LegacySite.tsx` — mounts the preserved site experience
- `src/legacy/home-markup.ts` — source homepage markup migrated into the app
- `src/legacy/site-runtime.ts` — existing interactions and page templates, updated to clean URLs and browser history
- `public/images/` — supplied images and extracted logo
- `public/menus/` — supplied menu PDFs

## Important integration notes

1. **Enquiry delivery:** set `GOOGLE_APPS_SCRIPT_URL` in `.env.local` to the existing Google Apps Script Web App endpoint. Without it, the API safely reports that the enquiry was not saved and the UI's WhatsApp fallback remains available. Do not put this secret URL in browser code.
2. **Google reviews:** the source HTML intentionally contained no verified review cards. This project adds a review section linking to Google, but does not invent seven customer testimonials. Supply the exact seven approved Google review texts, reviewer display names, ratings and dates (or an approved review provider feed) before rendering those cards.
3. **Chat privacy:** chatbot messages are maintained in the visitor's current page/browser memory only; no conversation transcript is sent to a shared server or stored as a shared conversation. Reloading clears the visible chat. This is a local menu/help chatbot, not an authenticated AI chat service.
4. **Booking dates:** date input is constrained from the visitor's local current date through three years ahead; submit validation repeats the same rule. Server-side API validation also enforces the range.
5. **Authentication:** the existing login/register UI is a front-end demo backed by browser localStorage, not production authentication. Connect a real identity provider and database before using it for real accounts or sensitive data.

## Images and menus

The original image filenames are preserved under `public/images/`. The five supplied PDF menus are in `public/menus/`.
