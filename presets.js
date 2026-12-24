/**
 * Standard passport, visa, and official portal photo presets.
 * Dimensions are computed at 300 DPI for physical units (mm / in).
 *
 * Guide values (fractions of total image height, measured from TOP):
 * - headTopMin / headTopMax: expected crown zone
 * - eyeMin / eyeMax: expected eye-line band
 * - chinMin / chinMax: expected chin zone
 */
window.PP_PRESETS = [
  {
    id: "us-passport",
    label: "US Passport / Visa (2 × 2 in)",
    width: 600,
    height: 600,
    physical: "2 × 2 in (51 × 51 mm)",
    maxKb: 240,
    format: "image/jpeg",
    note: "Square 2 × 2 in at 300 DPI. Head should cover 50–69% of height; eyes 56–69% from bottom.",
    guide: { headTop: 0.11, chinBottom: 0.72, eyeMin: 0.31, eyeMax: 0.44 }
  },
  {
    id: "us-dv-lottery",
    label: "US DV Lottery (600 × 600 px)",
    width: 600,
    height: 600,
    physical: "600 × 600 px",
    maxKb: 240,
    format: "image/jpeg",
    note: "Strict JPEG, 600 × 600 px square, maximum 240 KB. Plain white or off-white background.",
    guide: { headTop: 0.11, chinBottom: 0.72, eyeMin: 0.31, eyeMax: 0.44 }
  },
  {
    id: "india-passport",
    label: "India Passport / Visa (2 × 2 in)",
    width: 600,
    height: 600,
    physical: "2 × 2 in (51 × 51 mm)",
    maxKb: 1000,
    format: "image/jpeg",
    note: "Square 2 × 2 in (commonly 600 × 600 px). Many Indian e-Visa portals cap JPEG size between 300 KB and 1 MB.",
    guide: { headTop: 0.10, chinBottom: 0.72, eyeMin: 0.31, eyeMax: 0.44 }
  },
  {
    id: "uk-passport",
    label: "UK Passport (35 × 45 mm)",
    width: 413,
    height: 531,
    physical: "35 × 45 mm",
    maxKb: 500,
    format: "image/jpeg",
    note: "35 × 45 mm at 300 DPI. Head height (crown to chin) roughly 29–34 mm (64–75% of height).",
    guide: { headTop: 0.09, chinBottom: 0.79, eyeMin: 0.33, eyeMax: 0.46 }
  },
  {
    id: "eu-schengen",
    label: "EU / Schengen Visa (35 × 45 mm)",
    width: 413,
    height: 531,
    physical: "35 × 45 mm",
    maxKb: 500,
    format: "image/jpeg",
    note: "Standard biometric 35 × 45 mm. Head height roughly 32–36 mm (70–80% of frame height).",
    guide: { headTop: 0.08, chinBottom: 0.82, eyeMin: 0.34, eyeMax: 0.48 }
  },
  {
    id: "nepal-passport",
    label: "Nepal Passport / e-Passport (35 × 45 mm)",
    width: 413,
    height: 531,
    physical: "35 × 45 mm",
    maxKb: 300,
    format: "image/jpeg",
    note: "35 × 45 mm at 300 DPI with plain white background and neutral expression.",
    guide: { headTop: 0.09, chinBottom: 0.80, eyeMin: 0.34, eyeMax: 0.47 }
  },
  {
    id: "canada-passport",
    label: "Canada Passport (50 × 70 mm)",
    width: 591,
    height: 827,
    physical: "50 × 70 mm",
    maxKb: 500,
    format: "image/jpeg",
    note: "50 × 70 mm at 300 DPI. Face height (chin to crown) between 31 and 36 mm (44–51% of frame).",
    guide: { headTop: 0.16, chinBottom: 0.65, eyeMin: 0.33, eyeMax: 0.44 }
  },
  {
    id: "australia-passport",
    label: "Australia Passport (35 × 45 mm)",
    width: 413,
    height: 531,
    physical: "35 × 45 mm",
    maxKb: 500,
    format: "image/jpeg",
    note: "35 × 45 mm at 300 DPI. Head size (chin to crown) 32–36 mm (71–80% of frame height).",
    guide: { headTop: 0.08, chinBottom: 0.82, eyeMin: 0.34, eyeMax: 0.48 }
  },
  {
    id: "custom",
    label: "Custom Size…",
    width: 413,
    height: 531,
    physical: "Custom",
    maxKb: 240,
    format: "image/jpeg",
    note: "Enter exact pixel, millimeter, or inch dimensions with custom DPI.",
    guide: { headTop: 0.10, chinBottom: 0.78, eyeMin: 0.32, eyeMax: 0.46 }
  }
];
