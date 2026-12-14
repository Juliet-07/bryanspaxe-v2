# Bryanspaxe website

React 18 + Vite 5 + Tailwind CSS 3, with GSAP (ScrollTrigger) and Lenis for the scroll effects.
The blog is read from Contentful. Deployed on Vercel (`vercel.json` sends every path to the app).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run lint
```

Copy `.env.example` to `.env` and fill in the Contentful values. `VITE_CONTACT_ENDPOINT` is optional.

## Where to change things

Almost everything you will want to edit is plain data in `src/data/`. No component code needs touching.

| To change… | Edit |
|---|---|
| Phone numbers, emails, address, headline numbers, "Why us" cards, contact form topics | `src/data/site.js` |
| Client logos in the scrolling strip | `src/data/clients.js` (drop the image in `public/images/clients/`, add one line) |
| OEM logos | `src/data/oems.js` |
| The four services and their sub-services | `src/data/services.js` |
| Projects (cards, project pages, map pins) | `src/data/projects.js` (photos go in `public/images/projects/`) |
| Industries | `src/data/industries.js` |
| Supply catalogue pages, product tiles | `src/data/catalogue.js` |
| Hero video and its captions | `src/data/hero.js` |
| Blog articles | Contentful (same content model as before) |

Notes:
- A project with a single photo shows no gallery. Two or more photos gets the gallery and the full-screen viewer.
- A project with `coords: null` is listed but not pinned on the map.
- The client count in the home page stats is calculated from `clients.js`.

### Replacing the files
- **Catalogue PDF**: replace `public/media/Bryanspaxe-Supply-Catalogue.pdf` (same file name), and the page images in `public/images/catalogue/cat-1.jpg` to `cat-6.jpg` for the online flipbook. Update `pages` and `sizeLabel` in `src/data/catalogue.js` if the page count changes.
- **Hero video**: replace `public/media/hero-reel.mp4` and the poster `public/images/home/hero-poster.jpg`, then update the shot timings and captions in `src/data/hero.js`.

## Structure

```
src/
  data/         content (see above)
  pages/        one file per page
  components/
    layout/     navbar, footer, preloader, cursor
    home/       sections of the home page
    sections/   shared sections (project card, map, contact form, call-to-action band)
    catalogue/  flipbook
    ui/         buttons, split-text headlines, reveal and count-up animations
  context/      smooth scroll, page transition, image viewer
  hooks/        Contentful blog hooks
  lib/          GSAP setup, route titles
tailwind.config.js   brand colours, fonts, breakpoints
src/index.css        shared classes (buttons, headings, form fields)
```

## Routes

`/`, `/services`, `/consultation`, `/procurement`, `/installation`, `/support`, `/projects`, `/projects/:slug`, `/catalogue`, `/blog`, `/blogDetails/:id`.
The old `/aboutUs` and `/contactUs` now send visitors to the matching section of the home page.

## Contact form

If `VITE_CONTACT_ENDPOINT` is set, the form sends its fields to it as JSON. Otherwise it opens the visitor's email app with the message prepared for `info@bryanspaxe.com`.

## Design tokens

Brand colours (`ink`, `royal`, `signal`, `paper` and so on), the three font families (Archivo, Instrument Sans, IBM Plex Mono, self-hosted through fontsource) and the breakpoints live in `tailwind.config.js`. The navbar switches to the mobile menu below 1100px. The pinned projects scroller and stacked service cards are desktop-only (1024px and up).
