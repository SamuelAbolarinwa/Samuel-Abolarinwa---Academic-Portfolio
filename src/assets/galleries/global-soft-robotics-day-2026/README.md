# IEEE RAS Global Soft Robotics Day 2026: Event Gallery

## Folder Path
`src/assets/galleries/global-soft-robotics-day-2026/`

## How to Add Photographs
1. Copy your event photographs into this directory (`src/assets/galleries/global-soft-robotics-day-2026/`).
2. Prefix filenames with numbers for natural display ordering (e.g., `01-hosting-opening.jpg`, `02-local-audience.jpg`, `03-epfl-debate-screen.jpg`, `04-obed-honour-talk.jpg`, `05-peter-apeh-talk.jpg`, `06-organising-team.jpg`).
3. Supported image formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg` (case-insensitive).

## Automatic Discovery vs. Captions & Alt Text
- **Automatic discovery:** You do **not** need to update a manifest just to display images. Vite automatically discovers all supported image files in this folder at build time.
- **Custom captions and alt text (optional):** If you want custom captions or descriptive alt text per photograph, add entries under `'global-soft-robotics-day-2026'` in `src/data/galleries.ts` inside `imageMetadataRegistry`, keyed by exact filename. Otherwise, humanised alt text is generated from the filename automatically.

## Empty Folder Behaviour
When this folder contains no image files, the website renders the Global Soft Robotics Day 2026 entry cleanly with no empty carousel, broken image or extra spacing.
