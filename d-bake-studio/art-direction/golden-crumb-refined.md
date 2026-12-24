# D Bake Studio — Refined Direction: Golden Crumb (Approachable Premium)

## Status

- **Project:** D Bake Studio (conceptual portfolio project)
- **Location concept:** Copenhagen, Denmark
- **Deliverable:** Refined creative direction based on founder selection of Direction 3 ("Golden Crumb") and the independent Design Critic review
- **Implementation:** None. This is a proposal refinement only — no website code, no final design tokens, no CSS variables, and no implementation files have been created.
- **Selection status:** Founders indicated preference for Direction 3. This refinement is prepared for founder review. No direction is final until both founders explicitly approve the refined direction.

## Inputs Used

- `art-direction/creative-directions.md` (original Direction 3 proposal)
- `quality-reviews/design-critic-review.md` (independent critic review — findings addressed below)
- `brief/project-brief.md`
- `research/market-and-competitor-research.md`
- `client-projects/d-bake-studio/AGENTS.md`
- Parent `AGENTS.md`

## Founder Direction (to preserve)

Founders selected **Golden Crumb** and asked for this emotional identity:

- Warm and comforting
- Inspiring and delightful
- Calm and peaceful
- Sophisticated and elegant

Core positioning: **APPROACHABLE PREMIUM**.

This refinement keeps Golden Crumb's sensory warmth, calm pacing, and crafted elegance, but removes the "exclusive boutique" risk and grounds the concept in practical bakery needs.

---

## 1. What Changed — Significant Refinements

This section explains every significant change made in response to the founder brief and the Design Critic review.

| Critic/founder issue | Original D3 risk | Refinement made |
|---|---|---|
| Felt too premium/exclusive | Cinematic, "slow down", boutique mood could distance everyday visitors | Repositioned as **Approachable Premium**: "a beautiful bakery you can actually walk into." Practical info (hours, location, menu) is visible early; language is plain and welcoming; no velvet-rope cues, no "reserve your indulgence" tone. |
| Dependence on high-quality photography | Cinematic/golden-hour shots were central; weak placeholders would break the concept | Added a **photo-light composition system** with two hero modes (photo-led and type-led), a minimum photo set, free-placeholder rules, and non-photo fallbacks (typography, solid colour panels, texture crops, simple SVG line motifs). The layout must work with 0–2 strong photos. |
| Too close to Direction 1 | Both warm, serif+sans, parchment/brown, similar homepage modules | Sharpened differentiation: Golden Crumb becomes a **"quiet counter"** concept (calm curated display, deliberate pacing, dark/light anchor panels) rather than D1's "morning table" (lively, communal, terracotta morning energy). Different hero structure, product model, colour rhythm, and copy voice. |
| Colour contrast/accessibility under-specified | Burnt Honey/Berry accents risky; dark sections needed token discipline; contrast claims were unverified | Reassigned colour roles for accessibility: Cocoa/ink for text, Burnt Honey as decorative/large-accent only unless a darker verified variant is used; removed Berry/Plum as an undefined accent; defined dark-section rules, focus-visible, reduced-motion, keyboard menu, form/error behavior, and "verify before implementation" requirement. |
| Practical website experience gaps | Menu schema, map/contact/privacy, language, browse-only guardrails, mobile-first tasks were vague | Added concrete content/UX rules: menu schema, contact method, map-as-link default (no third-party embed by default), English concept assumption, browse-only guardrails, and a mobile-first "first screen" priority order. |
| Generic AI pattern risk | Could drift into premium-template clichés | Explicitly banned generic patterns for this direction (glassmorphism, gradient blobs, fake "crafted with love" stock-hero, identical SaaS cards, decorative noise without purpose). Motifs are limited and meaningful. |
| Assumptions phrased as facts | Contrast/effect claims sounded certain | All contrast/effect statements are now phrased as **design intent to be verified**. Subjective research observations remain labeled as subjective. |

---

## 2. Refined Core Concept — "The Quiet Counter"

### Core identity

Golden Crumb is a small, considered bakery where the day slows down for a moment. The brand feels **calm, warm, and beautifully made** — like stepping up to a counter where good bread is laid out with care and someone is glad you came in. It is premium in attention and craft, but never intimidating.

### Brand positioning

**Approachable premium:** thoughtfully made baking, presented with calm confidence and everyday warmth. Quality is visible in the details; welcome is visible in the language, clarity, and ease of use.

### Personality traits

- Warm
- Calm
- Considered
- Delightful
- Graceful
- Welcoming

### Intended emotional response

"I can breathe here — and I want something warm." The visitor should feel comfort, gentle delight, and trust. The site should invite a real visit, not just admiration.

### What "Approachable Premium" means in practice (guardrails)

- **Premium =** care, pacing, quality materials/photography, clear hierarchy, refined typography, no clutter.
- **Approachable =** plain language, visible hours/directions, easy menu scanning, warm human cues, no exclusionary tone, no "luxury lifestyle" posturing.
- **Never:** cold minimalism, hidden practical info, tiny low-contrast text, "exclusive collection" language, fake heritage claims, or price secrecy presented as sophistication.

---

## 3. Visual Identity (Refined Proposal)

> These are proposed direction values, not final design tokens. Final token names/values must be defined in the design system only after founder approval and contrast verification.

### 3.1 Colour palette

| Role | Name | HEX | Intended use | Accessibility note (to verify) |
|---|---|---|---:|---|
| Primary dark anchor | Cocoa | `#3B2A22` | Header/wordmark, primary headings, primary buttons (light text), footer background | Expected to pair well with Warm Parchment/white for text; verify all pairings. |
| Primary light background | Warm Parchment | `#FAF7F2` | Main page background, reading surfaces | Primary reading background. |
| Secondary light surface | Buttercream | `#F2E6C9` | Soft section bands, menu highlights, quote panels, featured-item background | Use with Cocoa text; do not use as text colour on light backgrounds. |
| Primary accent (decorative/action fill) | Burnt Honey | `#B8793E` | Decorative rules/icons, large display accents, button fill only when paired with a verified dark text/contrast treatment | **Do not use for small body text on Warm Parchment.** For text links/small labels, use Cocoa or a darker verified honey variant (to be defined during design-system phase). |
| Support neutral | Soft Crust | `#D9CFC2` | Borders, dividers, input borders, subtle structure | Decorative/structural only; not for body text. |
| Focus/utility accent | Deep Honey (placeholder role) | TBD (darker than Burnt Honey) | Text links, focus emphasis, small accent text where Burnt Honey fails | Must be selected and contrast-verified before implementation. No final token created now. |

**Removed from original D3:** Berry/Plum `#7A4A4A`. The critic correctly noted it was undefined. The refined palette is tighter; seasonal warmth can be expressed through photography and Buttercream panels rather than an extra accent.

**Colour usage rules (to prevent contrast failures):**
- Default body text: Cocoa on Warm Parchment or Warm Parchment/near-white on Cocoa.
- Primary CTA: Cocoa-filled button with light text, or Burnt Honey-filled button only if text contrast passes verification; otherwise use Cocoa button with Burnt Honey hover/accent detail.
- Links in body text: Cocoa underline by default (or verified Deep Honey), not Burnt Honey-on-cream small text.
- No text over busy images. Text sits on a solid Cocoa/Warm Parchment panel or a verified solid scrim.
- Colour is never the only state indicator (hover/focus/active also use underline, border, weight, or icon change).

### 3.2 Typography

- **Headings:** Libre Baskerville (Google Fonts, free at time of writing; confirm licensing/availability at implementation; consider self-hosting for privacy/performance). Elegant, calm, readable at display sizes.
- **Body / UI:** Source Sans 3 (Google Fonts, free at time of writing; same confirmation note). Clear, neutral, robust for menus, hours, forms, and small UI.
- **Accent use:** Libre Baskerville italic for *short* pull quotes only (one line/two lines max). No long italic blocks.

**Typography rules:**
- Use warm, generous line height for body text.
- Keep heading sizes calm, not oversized "luxury poster" extremes on mobile.
- Menu items and practical info prioritize legibility over style.
- Avoid all-caps long text; small labels may use spaced caps sparingly.
- Font loading: define fallbacks (serif/sans) and use `font-display: swap`; prefer self-hosted fonts if practical within project constraints.

### 3.3 Image and photography direction (photo-light strategy)

The refined direction keeps Golden Crumb's appetizing, sensory feel but no longer depends on a perfect cinematic shoot.

**Photography style (when real/approved images exist):**
- Natural warm light, close-but-honest crops (crumb, crust, flour, seasonal ingredients).
- A mix of **product detail** and **welcoming context** (counter, table, hands, a place to sit) — not only isolated luxury close-ups.
- Calm compositions with breathing room; no harsh filters.
- Include at least some "everyday visit" cues (a coffee cup, paper bag, counter scene) to support approachability.

**Minimum photo set (concept planning):**
1. One signature product/process image (hero-capable).
2. One welcoming context image (counter/bakery interior or table moment).
3. 3–6 product/category images (bread, pastries, seasonal).
4. Optional: one ingredient/detail texture image.

**If strong photography is unavailable (₹0 / no real assets):**
- Use **Hero Mode B** (type-led, see Experience section) with solid colour panels and optional small texture crop.
- Use free licensed placeholders only if licensing is verified and founders approve the source; label clearly as **concept placeholders** in internal docs/demo notes.
- Do not use generic stock images that feel artificial, staged, or unrelated to Copenhagen/artisan baking.
- Product cards may use a no-photo layout: item name, description, small baked-goods line icon/SVG, and Buttercream surface.
- Never fake "our bakery" with random interior stock presented as D Bake Studio.

**Image performance/accessibility rules:**
- Responsive image sizes, lazy loading for non-hero images, width/height attributes to reduce layout shift.
- Meaningful alt text for informative images; decorative images use empty alt.
- No text embedded in images.
- No heavy autoplay video required. (A future process video is optional only with real assets, performance care, and explicit founder approval; static-first is the default.)

### 3.4 Graphic elements and visual motifs

- **Fine line rules:** calm structure, used for dividers and section framing.
- **Oven-score line motif:** a simple single curved line (inspired by bread scoring) used sparingly as a section accent — not repeated everywhere.
- **Soft grain texture:** optional, very low-opacity, only on Cocoa/dark sections for depth; never behind small text.
- **No generic motifs:** no blobs, no glass cards, no neon glows, no random geometric confetti, no "AI bakery" icon soup.

---

## 4. Website Experience (Refined)

### 4.1 Site structure (unchanged required pages)

- Home
- Our Story
- Menu
- Visit Us
- Contact

No online ordering, no cart, no delivery flow, no account system.

### 4.2 Navigation approach

- **Desktop:** clear top bar — wordmark left, links (Our Story, Menu, Visit Us, Contact) right. "Visit Us" is visually emphasized as a practical action.
- **Mobile:** compact header with wordmark + Menu button + visible "Visit" shortcut (not buried). Menu opens an accessible drawer/panel.
- **Accessibility behavior:** keyboard-operable toggle (`aria-expanded`, `aria-controls`), focus moves into menu when opened, Escape closes, focus returns to toggle, no focus trap bugs, visible focus outline.
- **No interruption:** no country popup, no newsletter modal on load, no cookie banner simulation beyond what is actually needed (and no third-party tracking by default).

### 4.3 Homepage layout concept (refined)

The homepage is calmer than D1's "morning bustle" but more practical than original D3's cinematic drift.

1. **Header + practical anchor**
   - Wordmark and navigation.
   - A small, high-contrast info strip or inline cue: "Copenhagen concept bakery · See menu · Plan a visit" (concept placeholder wording, to be approved). On mobile this becomes a compact practical bar.

2. **Hero (two-mode system)**
   - **Mode A — Photo-led (preferred when a strong image exists):** split layout. Left: solid Cocoa panel with headline, short welcoming line, and two CTAs. Right: warm product/context photo. No text over busy photo.
   - **Mode B — Type-led (fallback / low-photo):** full-width Warm Parchment/Cocoa composition with large headline, Buttercream accent block, short intro, and a small texture/detail image or SVG line motif. Elegant without needing a cinematic shoot.
   - **Headline direction (placeholder):** "Good bread, gently made." / "A warm moment, baked fresh." (examples only; founders approve final copy).
   - **Supporting line (placeholder):** plain and welcoming, e.g., "Artisan bread and pastries in the heart of Copenhagen. Come in, take your time." (location phrasing must remain a concept placeholder unless verified).
   - **CTAs:** Primary "See the menu" (browse). Secondary "Plan your visit" (practical).

3. **Signature bakes (curated, browse-only)**
   - 3 featured items/categories with short sensory descriptions (concept placeholders).
   - Cards are simple: image or no-photo surface, name, one-line description. No fake prices, no "add to cart," no shop UI.

4. **The D Bake feeling (story/value teaser)**
   - Short philosophy block on Buttercream/Warm Parchment with a small pull quote (placeholder) and a "Read our story" link.
   - Focus on care, craft, and everyday welcome — not invented heritage.

5. **Visit Us preview (practical, prominent)**
   - Clear block with address placeholder, opening-hours placeholder, and directions CTA.
   - Directions use a normal map-link (e.g., opens maps provider) rather than an embedded third-party map by default. Any embed/third-party service requires privacy check and both founders' approval.
   - Includes a "how to find us" note area for real details later.

6. **Small delight / seasonal note (conditional)**
   - Optional Buttercream strip: "Seasonal bakes change with the week" style note — only used when real seasonal content exists. No "fresh today" claim unless confirmed.

7. **Footer**
   - Cocoa background, light text (verified contrast), contact placeholders, hours, quick links, concept-project notice where appropriate.

### 4.4 Menu page (practical model)

- **Browse-only structure:** category sections (Bread, Pastries, Seasonal — concept categories; confirm with real data).
- **Each item includes:** name, short plain-language description, optional allergen/dietary note placeholder.
- **Prices:** not invented. If real prices are unavailable, omit price fields and do not show fake "from €X". The layout must not look broken without prices.
- **No ordering cues:** no cart icons, no quantities, no checkout language.
- **Scan-friendly:** clear category headings, consistent spacing, mobile-friendly list/cards.

### 4.5 Our Story page

- Honest, warm, short sections: what we bake, how we care, what to expect when you visit.
- No invented founding year, awards, family history, or sourcing claims.
- One process visual sequence (concept): mix, shape, bake, welcome — can be photos, illustrations, or simple text+icon steps depending on assets.
- Ends with a practical invitation: "Come by" + Visit Us CTA.

### 4.6 Visit Us page

- Prominent hours, address, neighborhood/directions note (placeholders clearly marked).
- Accessibility-friendly map alternative: address text + "Open in Maps" link. Static map image only if source/licensing/privacy are approved.
- Transport/parking notes only if real info is provided.
- Calm atmosphere image or type-led panel; practical details first on mobile.

### 4.7 Contact page

- Simple, low-risk default: email address placeholder, phone placeholder, address, and opening hours.
- Contact form is **optional, phase-two** only if needed; it introduces backend/spam/privacy/maintenance concerns under ₹0 constraints. If used later, it must use an approved privacy-safe service or simple mailto fallback, with no secrets in frontend code.
- No fake social links. Show social icons only when real URLs are provided.

### 4.8 Mobile-first practical rules

- First mobile viewport should show: wordmark, menu/visit access, headline, one CTA, and a practical cue (hours or location hint).
- Tap targets >= 44px.
- No hover-only interactions.
- Sticky/quick access pattern for Visit/Menu on long pages (simple, non-intrusive).
- Sections stack with clear spacing; dark/light blocks keep readable contrast.
- Images sized for mobile; avoid large decorative downloads.

---

## 5. How This Differs from Direction 1 ("The Morning Table")

| Dimension | Direction 1 — The Morning Table | Refined Golden Crumb — The Quiet Counter |
|---|---|---|
| **Core metaphor** | Shared morning table, lively neighborhood ritual | Calm bakery counter, a quiet warm pause |
| **Energy** | Friendly, lively, everyday motion | Calm, deliberate, gently delightful |
| **Colour rhythm** | Light parchment + terracotta/sage accents | Cocoa/Parchment/Buttercream light-dark rhythm with restrained honey accent |
| **Hero** | Lifestyle photo + warm headline + dual CTA | Structured split panel (solid Cocoa + image) or type-led fallback; practical cue built in |
| **Product model** | Tactile category cards, "fresh/seasonal" strip | Curated signature bakes + clear browse-only menu list; no freshness claims unless confirmed |
| **Storytelling** | Morning/community moments, hands breaking bread | Care/process/atmosphere with calm sensory copy and practical invitation |
| **Premium handling** | Not premium-positioned | Approachable premium: refined pacing/materials, but practical and welcoming |
| **Photo dependency** | Needs believable human morning photography | Photo-light system with type-led fallback and no-photo menu option |
| **Visual motif** | Hand-drawn score mark / tactile paper feel | Fine rules + single oven-score line motif + restrained dark-surface grain |

This keeps Golden Crumb distinct as the calm, elegant, curated option while absorbing D1's practical warmth.

---

## 6. Accessibility Baseline (Direction-Non-Negotiable)

These rules apply before and during implementation. They are requirements, not nice-to-haves.

- **Contrast:** Target WCAG AA for normal text and UI components. Verify every text/background/button pair with a contrast checker before implementation. Do not ship unverified accent-text combinations.
- **Colour roles:** Burnt Honey is not body-text-on-cream. Cocoa is the default dark text/anchor. Deep Honey role must be verified if used for links.
- **Text over images:** Avoid by default. Use solid panels or verified scrims.
- **Keyboard:** All navigation, drawers, buttons, links, and form controls keyboard operable. Visible `:focus-visible` styles on light and dark surfaces.
- **Mobile menu:** `aria-expanded`, `aria-controls`, Escape close, focus return, no off-screen focus leaks.
- **Structure:** One H1 per page, logical heading order, landmarks (`header`, `nav`, `main`, `footer`), skip link.
- **Forms (if any):** visible labels, required-field indication, clear error messages, autocomplete attributes where appropriate.
- **Motion:** respect `prefers-reduced-motion`; no essential meaning conveyed by animation.
- **Images:** alt text for meaningful images, empty alt for decorative.
- **Tap targets:** minimum 44x44px.
- **Content:** plain language, no claims conveyed by colour/shape alone.

---

## 7. Content & Functional Assumptions (to resolve)

These are unresolved and must not be invented:

- **Business details:** real address, opening hours, phone/email, map destination.
- **Menu data:** real categories/items, descriptions, allergens/dietary notes, seasonal availability.
- **Prices:** include, omit, or "ask in store" — founder/client decision; no fake prices.
- **Language:** English-only concept assumed for now; confirm if Danish/bilingual is needed.
- **Photography/assets:** no real assets currently. Any free stock source/licensing requires founder review; placeholders must be labeled.
- **Contact method:** static contact details recommended for MVP; form only with approved privacy-safe approach.
- **Map:** external map link default; embedded map only with explicit founder approval due to third-party/privacy/performance implications.
- **Copy voice:** final headlines and story copy require founder approval.

---

## 8. Risks Remaining (Honest)

- **Photo quality still matters.** The photo-light system reduces dependence, but Golden Crumb will look best with a few real, warm images. Poor generic stock can still undermine it.
- **"Approachable premium" is a tension to manage.** Every implementation decision (copy, spacing, image choice, CTA wording) must be checked against the guardrail.
- **No real content yet.** Empty/placeholder menu and visit details can make any direction feel unfinished.
- **Palette still needs verification.** Proposed HEX values are direction-level; contrast must be tested before tokenizing.
- **Google Fonts are external resources.** Free at time of writing, but availability/terms can change; self-hosting is preferred for privacy/performance.

---

## 9. Next Required Steps (No implementation yet)

1. Both founders review this refined proposal.
2. Founders answer/confirm the open questions in Section 10.
3. Independent Design Critic reviews this refined proposal (recommended before any implementation).
4. Both founders give explicit approval of the refined direction.
5. Only after approval: define design system (verified colour tokens, type scale, spacing, components) and plan implementation.
6. Implementation/testing/critic review follow the project workflow in `AGENTS.md`.

---

## 10. Questions for Founders Before Final Approval

1. Does **"Approachable Premium / The Quiet Counter"** feel like the right balance of warm, calm, delightful, and elegant?
2. For the hero, do you prefer **Mode A (photo + solid Cocoa panel)** as default, or **Mode B (type-led)** as the safer concept-demo default?
3. Are you comfortable with **no embedded map** by default (use address + "Open in Maps" link) for privacy/performance?
4. Should the concept demo be **English-only**?
5. Should the menu show **no prices** (placeholders/omitted) rather than invented prices?
6. Do you want a **contact form** in MVP, or just contact details (email/phone/address) to keep it simple and low-risk?
7. Which practical cue matters most on mobile first screen: **opening hours**, **address/directions**, or **menu**?
8. Can we use clearly labeled free-licensed placeholder images from approved sources if needed, or should the concept avoid stock photos entirely and rely on type-led visuals?

*End of refined proposal. No implementation performed. No final design tokens created.*