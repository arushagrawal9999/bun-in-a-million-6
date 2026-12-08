# Bun in a Million — static website

A responsive, multi-page static website built with **HTML, CSS and vanilla JavaScript only**. No framework, package manager, build step or server-side runtime is required.

## Project structure

```text
.
├── index.html
├── pages/
│   ├── about.html
│   ├── booking.html
│   ├── gallery.html
│   └── menu.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── menu.js
│   ├── gallery.js
│   └── booking.js
├── assets/
│   ├── logo.png
│   ├── logo.webp
│   └── images/README.md
├── DESIGN-SPEC.md
└── README.md
```

## Run locally

From this folder, run a basic static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

You can also open `index.html` directly, but a static server is recommended for consistent path handling.

## Deploy

### GitHub Pages
1. Create a repository and upload the contents of this folder (the `index.html` file must be at the repository root).
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the default branch and `/ (root)`, then save.

### Vercel
1. Import the repository into Vercel, or drag this folder into a static deployment workflow.
2. Select **Other** / static output if prompted.
3. No build command and no output directory are needed; serve the repository root.

## Functional notes

- Navigation collapses to a mobile drawer on small screens.
- The header changes appearance after scrolling.
- Sections reveal on scroll; the marquee pauses on hover; image cards zoom subtly.
- The menu page has working category filters.
- The gallery page has a keyboard-accessible lightbox (Escape to close, arrow keys to browse).
- The booking form validates the request and opens WhatsApp with a prefilled message to the public business number **+91 99674 12613**. The visitor must press Send in WhatsApp; the restaurant must confirm availability. This static website does not store or confirm reservations.
- Address, phone, Instagram and Google Maps links are included.

## Photos and rights

The uploaded Bun in a Million logo is included locally. Real storefront/food photos are referenced from the public Civil Lines listing and linked Google-hosted listing photos. Image URLs and their source page are documented in `assets/images/README.md`. The Instagram profile itself was not accessible to the page fetcher, so its content is linked rather than copied into the gallery.

The images are currently hotlinked rather than stored locally because image-host downloads were not available in the build environment. This means those photos require an internet connection and could be moved, removed or rate-limited by their hosts. Before commercial launch, make sure the restaurant has permission to reuse them; ideally replace them with approved original photographs downloaded into `assets/images/` and update the image `src` attributes to relative local paths.

## Customisation

- Brand colours, fonts, grid, spacing, breakpoints and all motion rules live in `css/styles.css`.
- Header, scroll reveal and mobile navigation are in `js/main.js`.
- Menu filters, gallery modal and WhatsApp booking request are in their respective JS files.
- Design rationale and the reference-site audit are in `DESIGN-SPEC.md`.

### Latest visual adjustment

The homepage hero photo now uses `object-fit: contain` so the full source image stays visible within the arched frame. The hover zoom has been softened to prevent the image from feeling cropped on interaction. No other layout or section styling was changed.
