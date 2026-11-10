# GNDEC HARMONY Magazine — AI Agent Guidelines

This repository hosts the official digital archive and interactive flipbook reader for **HARMONY**, the annual college magazine of Guru Nanak Dev Engineering College (GNDEC), Ludhiana.

---

## 1. Tech Stack & Architecture

- **Framework & Runtime**: React 19 (`react`, `react-dom`), Vite 8
- **Routing**: `react-router-dom` v7 (Client-side routing with `BrowserRouter`)
- **Page-Flip Engine**: `page-flip` library for realistic 3D book page turning
- **Linter**: Oxlint (`oxlint`)
- **Deployment**: Configured for Vercel SPA routing (`vercel.json` rewrites all requests to `/index.html`)
- **Asset Processing**: Python (`extract_cover.py` with `fitz`/PyMuPDF & Pillow) for extracting cover pages and converting PDF pages to WebP/JPEG

---

## 2. Directory Structure

```text
GNDEC_MAGAZINE/
├── public/
│   ├── images/               # Team member photos, college logos, cover graphics
│   └── magazines/            # High-resolution page scans per edition
│       ├── harmony-2024/     # Harmony 2024 page images (.jpg)
│       ├── harmony-2025/     # Harmony 2025 page images (.jpg)
│       └── harmony-2026/     # Harmony 2026 page images (.jpg)
├── src/
│   ├── assets/               # Static icons and hero SVGs
│   ├── components/           # Core React components:
│   │   ├── About.jsx         # About Harmony page
│   │   ├── DigitalTeam.jsx   # Digital team member showcase & message
│   │   ├── FeaturedMagazine.jsx # Spotlight card for current/featured edition
│   │   ├── HeroSection.jsx   # Landing page hero section
│   │   ├── Home.jsx          # Home page view with editorial leadership
│   │   ├── MagazineCard.jsx  # Card component for magazine listing
│   │   ├── MagazineFooter.jsx# Site-wide footer with branding
│   │   ├── MagazineGrid.jsx  # Grid layout for editions
│   │   ├── MagazineHeader.jsx# Global navigation header
│   │   ├── Magazines.jsx     # Magazine catalog view
│   │   └── MagazineViewer.jsx# Interactive flipbook reader with zoom & pan
│   ├── data/
│   │   └── magazines.js      # Metadata, slug resolution, and page array generation
│   ├── App.jsx               # Route definitions and magazine slug router
│   ├── index.css             # Base styles, variables, typography
│   └── main.jsx              # React entry point
├── extract_cover.py          # Script for generating WebP covers from PDF
├── patch-page-flip.cjs       # Node postinstall hook for page-flip library patch
├── vercel.json               # SPA routing configuration for Vercel
├── vite.config.js            # Vite configuration
└── package.json
```

---

## 3. Essential Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server |
| `npm run build` | Builds production bundle into `dist/` |
| `npm run lint` | Runs oxlint across the project |
| `npm run preview` | Runs Vite preview for production testing |
| `node patch-page-flip.cjs` | Automatically runs on `postinstall` to patch `page-flip` transform calculations |

---

## 4. Key Implementation Details & Gotchas

### 4.1. The `page-flip` Patch (`patch-page-flip.cjs`)
- The upstream `page-flip` package has a positioning calculation quirk where transforms use fixed `translate3d(0, 0, 0)`.
- `patch-page-flip.cjs` modifies `node_modules/page-flip/` to use:
  ```js
  translate3d(${this.render.getRect().left}px, 0, 0) rotateY(${...}deg);
  ```
- **Rule**: If `node_modules` is reinstalled or updated, ensure `npm run postinstall` executes cleanly.

### 4.2. Magazine Data Architecture (`src/data/magazines.js`)
- Each magazine contains:
  - `id` / `slug`: Unique URL identifier (e.g. `harmony-2025`)
  - `totalPages`: Number of pages (or `'TBD'` for upcoming editions)
  - `coverImage`: Path in `public/`
  - `pages`: Array of image paths generated via `generatePages(slug, count, padding, prefix)`
  - `comingSoon`: Boolean flag indicating if reader is disabled / pending release
- When adding a new edition, verify page image file naming and zero-padding matching the format:
  `${slug}/${prefix}_page-${pageNum}.jpg` (or `.webp`).

### 4.3. Interactive Viewer (`MagazineViewer.jsx`)
- Handles both dual-page spread (landscape, screen width $\ge$ 630px) and single-page (portrait, screen width < 630px).
- Incorporates custom multi-touch pinch zoom and pan controls.
- When zoomed ($> 1$), pointer events on the flipbook container are set to `none` to prevent unintended page turns while dragging/panning.

---

## 5. Coding Standards & Guidelines

- **Component Architecture**: Keep components functional and modular. Maintain separation between UI presentations and data definitions.
- **Styling**: Component-level CSS files paired alongside `.jsx` files (e.g., `MagazineViewer.css`). Use responsive CSS media queries for mobile-friendly viewports.
- **Performance & Asset Loading**:
  - Use `loading="lazy"` on non-critical images.
  - Optimize page scans and covers (WebP/JPEG with reasonable compression).
- **Navigation**: Use `react-router-dom`'s `Link` component for internal SPA routing to prevent hard page reloads.

