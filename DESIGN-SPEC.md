# Bun in a Million — website design spec

## 1. Reference audit: Brar's (brars.com)

The live homepage and public category/product/footer examples were reviewed before implementation. The accessible page structure shows a brand-led food homepage with: product-led hero/slider content; a popular-products/category discovery area; dietary/feature tags; an image-led brand/community story; a recipes/content-card section; a news/updates grid; social/newsletter content; and a multi-column dark footer. The category screenshot confirms a compact charcoal navigation bar, a bright full-width category masthead, pill-like category filters, a light product grid and dark rounded controls. The product screenshot shows a strong full-bleed colour field, oversized heavy display type and compact feature callouts. The footer screenshot shows a contrasting newsletter panel overlapping/preceding a charcoal footer with columns for navigation, signup and contact details.

The text fetch does not expose the site's computed CSS, DOM box measurements, exact colour tokens, or runtime animation settings. Values below are therefore an implementation blueprint inferred from the live public page structure and visual examples, not a claim that hidden source CSS was recovered.

### Layout blueprint
- Header: compact dark charcoal navigation in the reference category view, centered brand mark, grouped links and high-contrast rounded action controls. The accessible captures do not conclusively establish whether the source header is sticky or transparent-to-solid on scroll; this build adopts a sticky translucent-to-solid header as a deliberate interaction adaptation.
- Homepage order adapted for the restaurant: hero → category/featured picks → menu highlights → about/story → gallery → booking CTA → location/social → footer.
- Content width: 1,220 px maximum; wide feature panels can bleed to the viewport edges.
- Desktop grid: 12-column editorial grid; 3-up product cards; 2-column story split; asymmetric photo collage; 4-up footer columns.
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 88 / 112 px. Major sections use approximately 88–112 px vertical spacing on desktop and 56–72 px on mobile.
- Card/media treatment: image-led cards with restrained corner radii (12–20 px), subtle borders, crop-to-fill photography and gentle hover zoom. Primary CTA controls are rounded pills.
- Footer: dark charcoal field; oversized brand statement; grouped navigation/contact/social information; contrasting warm signup/booking panel above it.

### Typography blueprint
- Headings: **Urbanist**, 800–900 weight, compact line height (0.88–1.0), uppercase display treatment, slight negative tracking (-0.04em to -0.06em).
- Body/UI: **DM Sans**, 400–600 weight, 1.45–1.65 line height, neutral tracking.
- Accent: **Cormorant Garamond** italic for occasional editorial words only.
- Scale: hero 76–104 px desktop / 46–58 px mobile; section heads 48–64 px / 36–44 px; card heads 22–28 px; body 15–17 px; labels 10–12 px with expanded tracking.
- The live source's exact font files and CSS declarations were not accessible. Urbanist + DM Sans are close, free Google Fonts substitutes selected for the bold geometric/sans visual hierarchy.

### Colour system
The Brar's visual examples suggest an approximate reference palette of charcoal `#231F20`, saturated yellow `#FFC82F`, vivid orange `#FF4B0A`, warm off-white `#FAF8F4` and a light lavender signup panel around `#C8B4E5`. These are visual approximations from public screenshots, not extracted CSS declarations. Bun's own supplied logo is orange/black, so the adaptation uses:
- Ink: `#171514`
- Charcoal: `#23201F`
- Paper: `#FAF7F1`
- Warm surface: `#F0E8DD`
- Brand orange: `#F06A45`
- Deep orange: `#D94D32`
- Butter yellow: `#FFC94A`
- Soft peach: `#F6D9CB`
- White: `#FFFFFF`
- Muted text: `#746D66`
These are chosen design tokens for Bun, not Brar's hidden computed hex values.

### Imagery
- Real food and storefront photos are referenced from the public Bun in a Million Civil Lines photo listing and its linked Google-hosted menu-item photos. The supplied Instagram profile was linked in the site but could not be fetched in this environment, so no Instagram-post imagery is claimed or fabricated. The visible storefront photo is used in the venue/gallery story; real burger, fries and snack photos are used in food cards.
- Photography uses warm, natural light, close crops, 4:3 / 3:2 / 1:1 ratios, object-fit cover, no illustration overlays and minimal borders.
- No Brar's assets, copy, logo or proprietary code are reused.
- Images are hotlinked from their public image hosts because this environment could not download remote binary files. For long-term ownership/performance, replace these with original/licensed local images in `assets/images/` before launch.

### Motion & interaction
- Header changes from translucent to solid after 24 px scroll; mobile drawer opens/closes with accessible button state.
- Hero text and imagery use a short page-load entrance (opacity + 18 px translate, 650–850 ms, cubic-bezier(0.2, 0.7, 0.2, 1)).
- Scroll reveals use IntersectionObserver with 20 px vertical movement and 720 ms duration; one-time reveal threshold around 0.12.
- Image hover: 1.04 scale over 500 ms; card lift: 4 px over 250 ms.
- Marquee: continuous horizontal ticker, 28–34 s linear; pauses on hover.
- Menu category tabs filter in-page cards; gallery images open a keyboard-accessible lightbox; booking form creates a WhatsApp booking-request message (no server-side booking storage).
- Reduced-motion media query disables non-essential movement.
- No custom cursor or heavy parallax was used; the reference's accessible page fetch did not verify these behaviours and the restaurant build prioritises mobile performance.

### Responsive behaviour
- The public captures do not expose exact source breakpoints. The build uses 1,100 px (wide/tablet grid changes), 760 px (mobile navigation, 2-column to 1-column layouts) and 480 px (small phone spacing/type tuning).
- Hero: 2-column at desktop, stacked with image after copy on mobile.
- Featured grid: 3 columns → 2 columns → 1 column at 480 px.
- Story: image/copy split → stacked; gallery collage collapses into a two-column grid.
- Footer columns: 4 → 2 → 1. Navigation becomes an off-canvas drawer; tap targets remain at least 44 px.
- Images retain intentional aspect ratios and use `object-position` tuning on mobile.

## 2. Restaurant facts used
- Name: Bun in a Million
- Address: 303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001, India
- Phone: +91 99674 12613 (public business listing)
- Public Google listing hours: daily 11:30 AM–11:30 PM. Confirm before publishing if the outlet's current hours differ.
- Instagram: https://www.instagram.com/bun.in.a.million/?hl=en
- Google Maps: https://maps.app.goo.gl/CeYvcRKA2i21X98h9
- Menu categories requested by the owner: burgers, wraps, appetizers and shakes. Item names on the menu page are drawn from a public listing/menu image; availability and prices can change, so the page asks visitors to confirm current pricing in-store/over WhatsApp.

## 3. Public image sources referenced
- Venue/storefront and food-photo listing: https://magicpin.in/Jabalpur/Civil-Lines/Restaurant/Bun-In-A-Million/store/6356b1/photos
- Individual public image hosts used in the site: `img.magicpin.com` and `lh3.googleusercontent.com` (direct URLs are listed in `assets/images/README.md`).
- Public source page for menu categories and items: https://magicpin.in/Jabalpur/Civil-Lines/Restaurant/Bun-In-A-Million/store/6356b1/menu
