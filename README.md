# PP Photo Resizer

A simple, privacy-first web tool for resizing, framing, and compressing passport, visa, and official portal photos directly in your browser. **Your photos never leave your device.**

**Live Demo:** https://manibhatt10.github.io/pp-photo-resizer/

---

## Features

- **100% Client-Side Privacy** — Processed entirely in the browser using the HTML5 Canvas API. No uploads, no accounts, no tracking.
- **International Presets + Custom Size** — Built-in dimensions and common KB caps for major passport/visa portals, plus custom `px`, `mm`, or `in` sizes with DPI conversion.
- **Framing Guide Overlay** — Visual crown, eye-line, chin, and center guides proportional to the selected preset.
- **Desktop & Mobile Friendly**
  - **Desktop:** click & drag to move, scroll wheel to zoom, arrow keys to nudge.
  - **Touch / Mobile:** 1-finger drag scrolls the page naturally; 2-finger pinch zooms in/out and pans the photo.
- **Basic Adjustments** — 90° rotation, fine straighten (`-15°` to `+15°`), horizontal flip, brightness, and contrast.
- **Exact File-Size Compression** — Automatically finds the highest quality that fits under your target KB limit for **JPG** and **WebP** (with lossless **PNG** also available).
- **Live Output Preview** — Displays final dimensions, file size, quality, and pass/warn status before downloading.

## Supported Presets

| Preset | Dimensions | Physical Size | Default Max Size |
| :--- | :--- | :--- | :--- |
| US Passport / Visa | 600 × 600 px | 2 × 2 in (51 × 51 mm) | 240 KB |
| US DV Lottery | 600 × 600 px | 600 × 600 px | 240 KB |
| India Passport / Visa | 600 × 600 px | 2 × 2 in (51 × 51 mm) | 1000 KB |
| UK Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| EU / Schengen Visa | 413 × 531 px | 35 × 45 mm | 500 KB |
| Nepal Passport / e-Passport | 413 × 531 px | 35 × 45 mm | 300 KB |
| Canada Passport | 591 × 827 px | 50 × 70 mm | 500 KB |
| Australia Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| Custom Size | Custom | `px`, `mm`, or `in` @ custom DPI | Custom |

> **Note:** Official requirements can change. Always double-check the exact pixel dimensions, background rules, and file-size limit on your issuing authority's portal before submitting.

## Run Locally

No build step or dependencies required:

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.

## Project Structure

```text
├── index.html   # App layout, workspace, and info modals
├── styles.css   # Responsive styling and light-mode theme
├── presets.js   # Country/portal dimensions and guide ratios
└── app.js       # Cropping, touch pinch/pan, and KB compression engine
```

## Contact

Found a preset that needs updating or have feedback? Reach out at [bhattmani10@gmail.com](mailto:bhattmani10@gmail.com).  
*(Please do not email personal ID photos or passport scans.)*
