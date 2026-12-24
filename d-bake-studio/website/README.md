# D Bake Studio — Homepage (Concept)

Static concept homepage for **D Bake Studio** (fictional artisan bakery, Copenhagen concept).  
This is a portfolio concept project, not a commissioned or live client website.

## What this is

- Single-page homepage: `index.html` + `styles.css` + `script.js`
- Warm editorial visual direction (espresso/cream/gold), existing brand/type preserved
- No paid dependencies, no build step

## Visual Improvement Pass 1 (this pass)

Preserved structure, branding, typography, and color palette. Changes focused on making the page feel like a premium, cinematic artisan bakery:

- **Hero (Priority 1):** Replaced the empty/broken hero media state with a real cinematic bakery still (`../assets/images/hero-bread.jpg`) used as poster + visible fallback.
- **Hero video integration:** Activated `../assets/images/hero-bakery-concept.mp4` as the actual background video (`autoplay muted loop playsinline`, `object-fit: cover`, `object-position: 62% 45%`, warm/dark overlay, keyboard-accessible pause/play control). Reduced-motion and load/playback failure show `hero-bread.jpg` instead. The asset's source URL and licence are **unverified**, so it is **not production-approved** (see `../assets/README.md`).
- **Featured products (Priority 2):** Replaced abstract CSS placeholder graphics with distinct bakery product photography for each card (loaf, pastry, seasonal). Editorial layout and warm palette kept. Copy remains clearly labeled as concept placeholders (no invented claims). On mobile (≤760px), each card's media frame matches its photo's native ratio (3:2 loaf, 5:4 croissants, 4:5 seasonal) with `object-fit: cover` and centred positioning, so all three products are fully visible without letterboxing; desktop retains the 4:5 editorial crop.
- **Story (Priority 3):** Added a bakery-process photograph and rebalanced layout into a two-column image + text composition to remove empty space.
- **Visit (Priority 4):** Added an atmospheric bakery interior image alongside the details grid. All business details remain explicitly labeled as placeholders (no map embed, no fake contact/location).

## Assets

See `../assets/README.md` for the full asset list, Unsplash source IDs, and missing-item notes.

Key files used:
- `../assets/images/hero-bakery-concept.mp4` (hero background video — source/licence unverified, not production-approved)
- `../assets/images/hero-bread.jpg` (hero poster and reduced-motion / failure fallback)
- `../assets/images/product-loaf.jpg`, `product-pastry.jpg`, `product-seasonal.jpg`
- `../assets/images/story-process.jpg`
- `../assets/images/visit-interior.jpg`

**Not included:** `../assets/hero-bakery-concept-mobile.mp4` (broken reference removed; the single video file serves all viewports).

## How to test

1. From the project root run a static server (so relative asset paths resolve):
   - `python3 -m http.server 8765`
2. Open `http://localhost:8765/website/index.html`
3. Verify:
   - Hero plays the muted looping background video with headline/CTAs readable over the warm/dark overlay.
   - Pause/play control works by click, Enter and Space, with an updated accessible label.
   - Featured cards show 3 distinct product photos with hover zoom.
   - Story shows process photo beside the story text (stacks on mobile).
   - Visit shows interior photo beside placeholder details (stacks on mobile).
   - Mobile nav toggle opens/closes menu (<=760px).
4. Responsive check: resize to ~390px and ~1440px (or use DevTools device toolbar).
5. Reduced motion: enable “prefers-reduced-motion” and confirm hero shows `hero-bread.jpg`, video is paused/hidden and the motion control is hidden.

## Tests actually completed (video integration pass)

- Headless Chromium via CDP over `http://127.0.0.1:8765/website/index.html` (server rooted at project folder).
- Video loading: HTTP 200, `readyState 4`, 1920×1080, ~12.05 s, `autoplay`/`muted`/`loop`/`playsinline` true, no `controls`, `currentTime` advanced and looped back to start.
- Pause/play control: Enter and Space key activation; visible/accessible name toggles between “Pause motion” and “Play motion” (verified via CDP Accessibility tree, no `aria-label` override).
- Layout/overlap geometry at 360×740, 390×844, 480×800, 760×720, 761×720, 980×720, 1280×800 and 1920×1080: no overlap between the control and emblem, note, CTAs or header; no horizontal overflow.
- Reduced motion (live media change and reload, desktop and mobile): `video.paused`, `.hero__video` hidden, `.hero__still` visible, motion control hidden; returning to normal motion resumed playback.
- Scripts disabled: `<noscript>` style hides `.hero__video` so no uncontrolled autoplay occurs; `hero-bread.jpg` remains visible.
- Failure fallback: blocked `.mp4` request → `hero.video-failed`, video hidden, `hero-bread.jpg` visible, control hidden.
- Mobile hero layout pass (390×844 target; also 360×740, 375×812, 430×932): zero horizontal overflow; lede and note wrap inside the viewport with ≥20px right slack; hero CTAs are 224px wide, left-aligned and fully visible; motion control sits 124px above the bottom (78px at 360×740) with 28px clearance above the note and 24–92px below the second CTA; no overlaps with buttons, note, emblem or header. Desktop layout unchanged.
- Headless screenshots captured at desktop (1440×900), mobile (360×740, 375×812, 390×844 first screen and lower hero, 430×932) and reduced-motion state; headline contrast sampled from rendered pixels against `#f4ebdd` (≥8.1:1) and `#e3bd78` (≥5.4:1).
- Mobile featured photography pass (360px, 390px, 430px): all three images load with 100% of their source visible (`object-fit: cover`, no empty bands), zero horizontal overflow; desktop 4:5 layout unchanged. Screenshots: `featured-after-360.png`, `featured-after-390.png`, `featured-after-390-lower.png`, `featured-after-430.png`, `featured-after-1440.png` (outside the project, in `/tmp/opencode/shots/`).
- Zero console errors; no failed requests other than the intentionally blocked `.mp4` in the fallback test.

## Not tested / limitations

- Not tested in real browsers beyond headless Chromium (no Safari/Firefox/iOS/Android device pass).
- No automated axe/Lighthouse accessibility audit run; manual/automated a11y verification still recommended.
- Rendered screenshots were captured but not visually reviewed by a vision-capable reviewer; layout checks are geometry- and pixel-based.
- The hero video's original source URL and licence are **unknown/unverified**; it is not production-approved and must not be published until provenance is documented and both founders approve.
- All copy/business details are concept placeholders; requires verified content before any delivery/publication.
- No deploy/publish performed (and none should be without both founders' approval).
