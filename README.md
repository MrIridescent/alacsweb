# Artsy Luxuria Atelier

A multi-route Next.js App Router website for Artsy Luxuria Atelier, presented as an independent luxury visual arts agency. The site is built with React and Next.js; there is no hand-authored `index.html` or legacy vanilla JavaScript entry point.

## Routes

- `/` — Home
- `/art` — Visual art disciplines
- `/artists` — Artist representation and development
- `/collecting` — Editions, originals and advisory
- `/projects` — Exhibitions, commissions and cultural partnerships
- `/spaces` — Bespoke canvas, prints, murals, textiles, floor art and sculptural commissions
- `/about` — The atelier and its approach
- `/contact` — Inquiry form

## Run locally

Install the dependencies with `npm install`, then start the development server with `npm run dev` and open `http://localhost:3000`.

The inquiry form posts to the existing Netlify function at `/.netlify/functions/inquiry`. Email delivery requires the existing `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` and `INQUIRY_FROM_EMAIL` environment variables.

Artwork assets are served from `public/art`. Framer Motion powers the navigation and scroll reveals, with reduced-motion preferences respected. Made-to-order spatial art briefs cover wall works, architectural murals, textiles and sculptural craft. Store, commission and trade inquiry links are included on the site.
