# QR Studio Pro

A client-side QR code generator built with React, Vite, Tailwind CSS, and `qr-code-styling`. Generate scannable, styled QR codes with custom logos, preset themes, and presentation frames—all directly in the browser.

## Features

- **8 Content Types:** URL, Wi-Fi Network, vCard Contact, Email, Phone Call, SMS, Plain Text, and Social Profile (with one-click clipboard paste for URLs).
- **26 Design Presets:** Live miniature QR previews grouped into Hand-Drawn & Sketched (8), Fresh Green (5), Vibrant (4), Ocean Blue (4), Warm Sun (3), and Minimal (2).
- **Logo Studio:** Upload custom images (PNG, JPG, SVG, WebP) or pick from 15 built-in icons (7 hand-drawn doodles + 8 brand/utility icons). Style logos with 7 badge shapes (Circle, Squircle, Square, Diamond, Hexagon, Star Badge, Original), custom background fill, padding, border color/width, shadow/glow, and scale.
- **Pattern & Color Controls:** 6 dot styles, square or circular boundary shapes, solid or linear/radial gradients with angle control, background color/transparency, and outer margin.
- **Corners & Eyes:** 4 outer frame styles, 2 inner pupil styles, and independent eye colors.
- **7 Presentation Frames:** Clean QR, Sketchbook Card, Bottom Pill Badge, Top Header Banner, Polaroid Instant Card, Modern Designer Card, and Smartphone Mockup with customizable text and colors.
- **Error Correction:** Selectable levels `L`, `M`, `Q`, and `H` (defaults to `H` for 30% redundancy with logos).
- **Export Options:** Download PNG (`500px`, `1024px`, `2048px`, or `4096px`), Framed Card PNG, vector SVG, or copy directly to clipboard.

## Tech Stack

- **React 19** & **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **qr-code-styling** for QR rendering and SVG/PNG export
- **HTML5 Canvas** for logo badge processing and framed card export

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
src/
├── main.jsx                       # App entry point with QRContextProvider
├── App.jsx                        # Main two-column studio layout
├── App.css                        # Custom slider, color picker, and scrollbar styles
├── index.css                      # Tailwind CSS entry
├── context/
│   ├── QRContext.jsx              # React context definition
│   └── QRContextProvider.jsx      # Centralized state, logo processing, and presets
├── Components/
│   ├── Navbar.jsx                 # Header with status badge and reset button
│   ├── DesignsGallery.jsx         # Filterable gallery of live preset previews
│   ├── MiniQRPreview.jsx          # Miniature QR renderer for preset cards
│   ├── PreviewPanel.jsx           # Sticky live preview and export controls
│   ├── ContentTab.jsx             # Content type forms and error correction
│   ├── LogoStudioTab.jsx          # Icon picker, file upload, and badge styling
│   ├── PatternTab.jsx             # Dot styles, QR shape, gradients, background
│   ├── CornersTab.jsx             # Corner eye styles and independent colors
│   ├── FramesTab.jsx              # Frame layouts, CTA text, and colors
│   ├── PresetsTab.jsx             # Full grid of all designer themes
│   └── Icons.jsx                  # UI SVG icons
└── utils/
    ├── contentFormatters.js       # Formats URLs, Wi-Fi, vCard, mailto, SMS, etc.
    ├── presets.js                 # 26 QR design theme configurations
    ├── presetIcons.jsx            # 15 built-in SVG logo icons
    └── processLogo.js             # Offscreen canvas logo shaping & styling
```
