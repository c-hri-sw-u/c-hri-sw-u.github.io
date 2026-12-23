# Yixi (Chris) Wu · personal site

[Map rules and maintenance](docs/lab-map.md) · [Work page workflow](docs/work-pipeline.md)

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`
(Settings → Pages → Source must be **GitHub Actions**).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- `src/pages/index.astro`: the homepage, a map of the works, and the reel (`/reel/<id>` opens it at a work). Two styles, dark and paper; the choice is kept in the browser.
- `src/data/work-pages.ts`: the long work pages (`/works/<id>`, drawn by `src/pages/works/[id].astro`) and each work's pictures on the reel.
- `src/pages/lab/`: the map's scoring sheet, on the dev server only.
- `src/content/works/*.md`: one file per work (icon, map position, dates). Generated once from the legacy `works.js` by `npm run extract-works`.
- `src/content/details/*.md`: the older detail pages (`/works/<id>`), for works with no long page yet. Read `docs/detail-pages.md` before making or changing one.
- `src/data/resume.ts`: the resume at `/resume/`. Its PDF (`/Yixi-Chris-Wu-Resume.pdf`, also served at the old `/Assets/cv.pdf`) is printed from the built page by `npm run resume-pdf`, which the deploy workflow runs after the build. It must stay one Letter page; the script stops if it doesn't. Neither carries a phone number: `npm run resume-private` prints the copy to send, with the number in `private/phone.txt`, into `private/` (not in git).
- `src/data/playground.ts`: the Playground page (`/playground/`), a card per experiment.
- `scripts/make-home-media.sh`: rebuilds the small homepage media in `public/media/home` from `public/Assets` (needs ffmpeg).
- `public/`: copied to the site as is: `Assets/` (source images), `icon/` and `media/`.
- Risee's product page lives at https://risee.gochris.work, from the `website` branch of the Risee repo. `/Risee` and other spellings are sent there by `public/404.html`.
- `server/trees/`: the small server that keeps the trees visitors plant on the map. How to run and deploy it: `server/trees/README.md`.
- `legacy/`: the original site (its map, work pages, Contact and their scripts), kept as an archive. It is not served, so none of its pages has a route.

# Icon System Design Rules for Portfolio Website

## Basic Identification
- **Identifier**: Letter + Number combination
  - Letter: Represents period (A=Undergraduate, B=Gap period, C=Graduate)
  - Number: Represents chronological order (e.g., first project in period B is B1)

## Visual Encoding Rules

### 1. Fill Style (Completion Status)
- **Black fill with white text**: Finished project
- **White fill with solid black outline**: Prototype
- **White fill with dashed black outline**: Unfinished project

### 2. Shape Distortion (Seriousness)
- **Regular shape**: More serious projects
- **Skewed shape**: Less serious/weird projects

### 3. Basic Shape (Project Type)
- **Square**: Physical space projects
- **Rounded diamond**: Virtual space/games
- **Circle**: Pure software/UI
- **Hexagon**: Combined hardware and software
  - Rounded hexagon: Emphasis on UI (more "soft")
  - Sharp hexagon: Emphasis on hardware (more "hard")
- **Octagon**: Complex multidisciplinary projects (combining code, physical elements, interaction, UI, etc.)

## Coordinate System Positioning

### 1. Vertical Axis: Digital → Physical
- **Upper area (Digital)**: Pure digital/virtual interaction
- **Lower area (Physical)**: Projects involving physical/bodily interaction (architecture, spaces, hardware devices)

### 2. Horizontal Axis: Reality → Vision
- **Left side (Reality)**: Projects based on current reality, solving practical problems
- **Right side (Vision)**: Projects exploring future possibilities, concepts, and visions

## Application Examples
- **A1 (Aurora House)**: Architectural design, positioned in lower left (Reality+Physical), square icon
- **C4 (Rethinking Rabbit R1)**: AI interaction concept, positioned in upper right (Vision+Digital), likely a circle or rounded shape
- **B2 (ReCury)**: Health technology product, positioned in middle-lower area (combining Reality and Vision, leaning Physical), possibly a hexagon

This comprehensive icon system visually communicates multiple dimensions of each project through shape, fill, position, and transformation, including period, completion status, seriousness, type, and positioning on both Reality-Vision and Digital-Physical axes.

