# Kevin's portfolio

The personal site of Kevin, a frontend engineer in Nigeria. It has a retro anime look: warm paper, ink outlines, hard shadows and keyboard-style skill keys.

![Link preview: Kevin, Frontend Engineer. From Interface To Database, I Build Products That Last.](app/opengraph-image.png)

## Pages

| Route        | What it shows                                        |
| ------------ | ---------------------------------------------------- |
| `/`          | A short introduction and the main tools              |
| `/portfolio` | Featured project, other projects, skills, experience |
| `/about`     | How Kevin works, and the current project             |
| `/contact`   | Ways to get in touch                                 |

## Features

- **Light and dark themes.** The site follows the visitor's system setting until they pick a theme, and then remembers it.
- **Page transitions.** Pages slide in the direction of travel, and the portrait moves between the pages that show it. These use React's `ViewTransition`.
- **Text motion.** Headlines and paragraphs rise in word by word. Visitors who ask for reduced motion see the text straight away.
- **Responsive layout.** Checked from 320px phones up to laptop width.
- **Static pages.** Every page is prerendered at build time.
- **Link previews.** Each page has its own title and description, and they share one preview image.

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [shadcn](https://ui.shadcn.com) and [Base UI](https://base-ui.com) for the base components
- [Lucide](https://lucide.dev) icons

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/bkay-stack/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                  |
| --------------- | ----------------------------- |
| `npm run dev`   | Starts the development server |
| `npm run build` | Makes a production build      |
| `npm run start` | Serves the production build   |
| `npm run lint`  | Checks the code with ESLint   |
| `npm run test`  | Tests the site in a browser   |

The tests use [Playwright](https://playwright.dev) and need its browsers once: `npx playwright install`. They build the site, then check every page, the loading intro and the moving portrait in Chrome's and Safari's engines, at desktop and phone sizes.

## Project structure

```text
app/          Pages, layouts, icons and the link preview image
components/   The sections and shared pieces of each page
constants/    The site's words, links, projects and skills
hooks/        Tracks which section is being read
styles/       Motion, and the color, type and radius tokens
tests/        Browser tests for the pages and the loading intro
types/        The shape of the content in constants/
```

## Change the content

Most of the text lives in [`constants/index.ts`](constants/index.ts), so an update rarely means touching a component. Search that file for `TODO` to find details that still need filling in.

The words in `app/opengraph-image.png` are part of the picture. If the headline on the first page changes, replace that image and update `app/opengraph-image.alt.txt`.

## Deploy

The site is a standard Next.js app, ready for [Vercel](https://vercel.com). There are no environment variables to set. Link previews use the production address that Vercel provides.
