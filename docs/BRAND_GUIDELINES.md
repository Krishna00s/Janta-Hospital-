# Janta Hospital — Official Brand Guidelines & Identity System

**Hospital:** Janta Hospital (जनता हॉस्पिटल लोहरदगा)  
**Location:** Powergunj, Near Head Post Office, Lohardaga, Jharkhand – 835302  
**Approved Direction:** Management-Approved Official Brand Identity (Rate Card Reference Direction)  
**Version:** 1.0.0 (Production Release)  
**Effective Date:** November 2026  

---

## 1. Brand Concept & Meaning

The official visual identity of Janta Hospital embodies community healthcare, compassionate medical service, and clinical excellence in Lohardaga, Jharkhand.

### Symbolism & Anatomy
1. **The Rounded Green Medical Cross:**
   - Universal sign of medical emergency, healing, and life-saving care.
   - Softened, rounded geometry conveys approachable, family-friendly, and non-intimidating healthcare rather than institutional severity.
   - Dual-tone partition symbolizes 24/7 round-the-clock availability: day care (vibrant medical green) and nighttime emergency vigilance (deep dark green).

2. **The Abstract Human Figures (Community & Family):**
   - Negative space within the cross forms three interlocking human figures: a central guardian/parent flanked by family/community members.
   - Represents the hospital’s core philosophy: treating the patient as a whole human being within their family and community.

3. **Organic Leaf-Like Curves (Care & Healing):**
   - Upward-curving organic lines flow into the figures, suggesting leaves, vital energy, recovery, and holistic well-being.
   - Rooted in organic growth and natural vitality, reflecting the clean natural environment of Jharkhand.

4. **Typography & Wordmark:**
   - **"Janta Hospital"**: Set in bold humanist geometric sans-serif, conveying authority, stability, and immediate legibility for all literacy levels.
   - **"LOHARDAGA"**: Formatted in wide-tracked uppercase green lettering, proudly anchoring the hospital as a trusted local healthcare landmark in Lohardaga.

---

## 2. Official Colour Palette

The Janta Hospital color palette is built on clinical contrast, organic botanical greens, and patient-first serenity.

| Token / Role | Hex Code | RGB | HSL | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Dark Green** | `#0F5132` | `rgb(15, 81, 50)` | `152°, 69%, 19%` | Primary wordmark, dark partition of emblem, high-contrast text, primary brand foundation |
| **Secondary Medical Green** | `#198754` | `rgb(25, 135, 84)` | `152°, 69%, 31%` | Light partition of emblem, location tracker ("LOHARDAGA"), active accents, badges |
| **Mint Accent** | `#D1F2E3` | `rgb(209, 242, 227)` | `153°, 57%, 88%` | White-variant accent, soft borders, subtle pill badges, hover states |
| **Light Surface** | `#F8FBF9` | `rgb(248, 251, 249)` | `130°, 25%, 98%` | Page body background, card backgrounds, low-strain clinical reading surfaces |
| **Emergency Red (Functional)** | `#A63F45` | `rgb(166, 63, 69)` | `356°, 45%, 45%` | Reserved exclusively for 24-hour emergency alerts, emergency phone buttons, and urgent care callouts |

---

## 3. Brand Asset Directory & File Locations

All production assets are centralized under `public/brand/` for public accessibility, CDN caching, and crawlability:

| Asset File | Format | Dimensions | Purpose & Usage |
| :--- | :--- | :--- | :--- |
| `public/brand/logo-primary.svg` | SVG | 460×100 viewBox | Standard horizontal lockup for light surfaces (Header, documents, letterheads) |
| `public/brand/logo-symbol.svg` | SVG | 200×200 viewBox | Standalone emblem for square avatars, app icons, and responsive compact spaces |
| `public/brand/logo-white.svg` | SVG | 460×100 viewBox | Inverted horizontal lockup for dark surfaces (Footer, dark signage, night banners) |
| `public/brand/logo-monochrome.svg` | SVG | 460×100 viewBox | Single-ink lockup for black-and-white print, stamps, bills, and monochrome stationery |
| `public/brand/logo-primary-transparent.png` | PNG | 3220×700 px | Ultra-high-resolution transparent raster asset for large print, billboards, and Google Schema |
| `public/brand/social-profile-1080.png` | PNG | 1080×1080 px | Square avatar on `#FFFFFF` with 20% safe margin for circular containers (WhatsApp, Meta, X) |
| `public/brand/icon-512.png` | PNG | 512×512 px | Android PWA splash screen & Google Play icon standard |
| `public/brand/icon-192.png` | PNG | 192×192 px | Android home screen icon standard |
| `public/brand/apple-touch-icon.png` | PNG | 180×180 px | iOS Home Screen & Safari touch icon on solid white surface |
| `public/brand/favicon-96.png` | PNG | 96×96 px | High-DPI desktop browser tab favicon |
| `public/brand/favicon.ico` | ICO | 16/32/48 px | Multi-resolution legacy & search engine crawler favicon icon |

---

## 4. Minimum Display Sizes & Clear Space

To maintain absolute legibility and prevent visual degradation:

### Minimum Sizing
- **Horizontal Primary Lockup (`logo-primary.svg`):**
  - Web: Minimum width `140px` (height `30px`).
  - Print: Minimum width `35mm` (1.4 inches).
- **Standalone Brand Symbol (`logo-symbol.svg`):**
  - Web: Minimum dimension `24×24px`.
  - Favicon: Engineered to remain legible at `16×16px`.
  - Print: Minimum dimension `8×8mm`.

### Clear Space Rule
- The minimum clear space surrounding the logo must equal **0.5× the height of the cross emblem** ("X/2").
- No typography, borders, photography edges, or page margins may intrude inside this protective perimeter.

---

## 5. Light vs. Dark Background Usage

### Light Surfaces (`#FFFFFF` to `#F8FBF9`)
- Always use `logo-primary.svg` or `logo-primary-transparent.png`.
- Symbol displays dual-tone `#198754` and `#0F5132`.
- "Janta Hospital" renders in `#0F5132`.
- "LOHARDAGA" renders in `#198754`.

### Dark Surfaces (`#0F5132`, `#0A5C4F`, `#073B32`, or Photographic Backgrounds)
- Always use `logo-white.svg`.
- Symbol renders in pure white with `#D1F2E3` mint partition.
- "Janta Hospital" renders in pure white (`#FFFFFF`).
- "LOHARDAGA" renders in mint accent (`#D1F2E3`).
- Divider line renders in mint accent with 40% opacity.

---

## 6. Social Media & Circular Avatars

Social media platforms (WhatsApp Business, Google Business Profile, Instagram, Facebook, X) crop square profile images into circular viewports:
- Use `public/brand/social-profile-1080.png`.
- The emblem is centered with **21% outer margin** to ensure that circular clipping never cuts off the arms or rounded corners of the medical cross.
- Background must remain solid `#FFFFFF` or brand `#0F5132` to avoid dark-mode artifacting in mobile messaging apps.

---

## 7. Print & Promotional Usage

For prescription slips, pathology reports, OPD receipts, rate cards, outdoor signage, and staff uniforms:
- Use `logo-primary-transparent.png` (3220×700 px) for crisp output up to 300 DPI.
- For vector workflows, export or place `logo-primary.svg` directly in Adobe Illustrator, InDesign, or CorelDraw.
- For single-color carbon copies or medical stamps, use `logo-monochrome.svg`.

---

## 8. Incorrect Usage Examples (Do's and Don'ts)

| Violation | Description | Rule |
| :--- | :--- | :--- |
| **Do Not Distort** | Squishing or stretching the aspect ratio. | Always lock aspect ratio (4.6:1 for lockup, 1:1 for symbol). |
| **Do Not Recolour** | Changing cross colors to random neon green, blue, or red. | Strictly use `#0F5132` and `#198754`. |
| **Do Not Crop Symbol** | Clipping the emblem corners or removing human figures. | Preserve the unified cross and care figures. |
| **Do Not Rotate** | Rotating the cross into an "X" shape. | Cross must remain upright (vertical/horizontal arms). |
| **Do Not Place on Busy Backgrounds** | Placing the primary dark logo directly on dark photographs. | Use `logo-white.svg` or add a white surface container. |
| **Do Not Embed Low-Res Rasters** | Pasting low-resolution JPEG screenshots into official documents. | Use the SVGs or `logo-primary-transparent.png`. |

---

## 9. Google Search & SEO Identity Alignment

To overcome Google displaying generic globe icons or domain strings (`jantahospitallohardaga.in`):
1. **Canonical Site Name:** `Janta Hospital`
2. **Alternate Name:** `Janta Hospital Lohardaga`
3. **Structured Data:** The root layout emits Google-compliant `WebSite` and `Hospital` JSON-LD schemas explicitly linking `alternateName` and `logo` pointing to the public canonical URL:  
   `https://jantahospitallohardaga.in/brand/logo-primary-transparent.png`.
4. **Favicon Stability:** Multi-size `.ico`, `.svg`, and `.png` icons are configured at stable root and brand URLs to ensure automated crawler indexing.
