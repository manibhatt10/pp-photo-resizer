# PP Photo Resizer

A simple, privacy-first web tool for resizing, framing, and compressing passport, visa, and official portal photos directly in your browser. **Your photos never leave your device.**

**Live Demo:** https://manibhatt10.github.io/pp-photo-resizer/

---

## Features

- **100% Client-Side Privacy** — Processed entirely in the browser using the HTML5 Canvas API. No uploads, no accounts, no tracking.
- **Searchable Preset Combobox** — Quickly search 22 global passport, visa, and exam form presets by country, alias, or document type (e.g., `usa`, `edv`, `prc`, `korea`, `dubai`, `pan card`), with the top 6 popular formats pinned at the top and **Custom Size...** pinned at the bottom. Full keyboard navigation (`↑`/`↓`, `Enter`, `Esc`).
- **Real Example Alignment Photo** — Shows a studio-style reference portrait with **Crown**, **Eyes**, and **Chin** lines on the upload screen and inside the **Photo Guide** modal.
- **Framing Guide Overlay** — Toggleable oval, crown, eye-line, chin, and center guides proportional to the selected preset.
- **Desktop & Mobile Friendly**
  - **Desktop:** click & drag to pan, scroll wheel to zoom, arrow keys to nudge (`Shift` for larger steps).
  - **Touch / Mobile:** 1-finger drag to pan, 2-finger pinch to zoom in/out, plus **on-screen nudge buttons** (`← ↑ ↓ →` — tap for precision or press-and-hold to move smoothly).
- **Undo / Redo & Adjustments** — Up to 40 history steps with **Undo / Redo** buttons (`Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, or `Ctrl+Y`), plus 90° rotation, fine straighten (`-15°` to `+15°`), horizontal flip, brightness, contrast, Fit, and Reset.
- **Exact File-Size Compression** — Automatically finds the highest quality that fits under your target KB limit for **JPG** and **WebP** (with lossless **PNG** also available).
- **Live Output Preview** — Displays final dimensions, file size, quality, and pass/warn status before downloading.

## Supported Presets

### Popular (Pinned at Top)
| Preset | Output (300 DPI) | Physical Size | Default Max Size |
| :--- | :--- | :--- | :--- |
| US Passport / Visa | 600 × 600 px | 2 × 2 in (51 × 51 mm) | 240 KB |
| US DV Lottery | 600 × 600 px | 600 × 600 px | 240 KB |
| India Passport / Visa | 600 × 600 px | 2 × 2 in (51 × 51 mm) | 1000 KB |
| UK Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| EU / Schengen Visa | 413 × 531 px | 35 × 45 mm | 500 KB |
| Nepal Passport / e-Passport | 413 × 531 px | 35 × 45 mm | 300 KB |

### More Countries & Forms
| Preset | Output (300 DPI) | Physical Size | Default Max Size |
| :--- | :--- | :--- | :--- |
| Canada Passport | 591 × 827 px | 50 × 70 mm | 500 KB |
| Canada PR / Citizenship Digital | 591 × 827 px | 50 × 70 mm | 500 KB |
| Australia Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| China Passport / Visa | 390 × 567 px | 33 × 48 mm | 200 KB |
| Japan Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| South Korea Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| Taiwan Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| Malaysia Passport / Visa | 413 × 591 px | 35 × 50 mm | 500 KB |
| Singapore Passport / IC | 413 × 531 px | 35 × 45 mm | 500 KB |
| Philippines Passport | 413 × 531 px | 35 × 45 mm | 500 KB |
| UAE / Gulf Visa | 413 × 531 px | 35 × 45 mm | 300 KB |
| India PAN Card / Exam Forms | 295 × 413 px | 25 × 35 mm | 50 KB |
| Bangladesh Passport | 413 × 531 px | 35 × 45 mm | 300 KB |
| Pakistan Passport | 413 × 531 px | 35 × 45 mm | 300 KB |
| Sri Lanka Passport | 413 × 531 px | 35 × 45 mm | 300 KB |
| Brazil Passport | 591 × 827 px | 50 × 70 mm | 500 KB |
| Custom Size... | Custom | `px`, `mm`, or `in` @ custom DPI | Custom |

> **Note:** Official requirements can change. Always double-check the exact pixel dimensions, background rules, and file-size limit on your issuing authority's portal before submitting.

## Run Locally

No build step or dependencies required:

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.

## Project Structure

```text
├── index.html                        # App layout, combobox markup, and info modals
├── styles.css                        # Responsive styling, combobox UI, and light-mode theme
├── presets.js                        # Country/portal dimensions, aliases, and guide ratios
├── app.js                            # Cropping, touch gestures, nudge, undo/redo, and KB compression
└── assets/
    └── example-passport-photo.jpg    # Real example alignment photo (600×600 px)
```

## Contact

Found a preset that needs updating or have feedback? Reach out at [bhattmani10@gmail.com](mailto:bhattmani10@gmail.com).  
*(Please do not email personal ID photos or passport scans.)*
