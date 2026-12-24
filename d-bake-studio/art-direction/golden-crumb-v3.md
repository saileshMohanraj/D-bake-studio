# D Bake Studio — Golden Crumb v3: Revised Creative Direction Proposal

## Status and Boundaries

- **Project:** D Bake Studio — conceptual portfolio project. Not a commissioned client project.
- **Deliverable:** Golden Crumb v3, a revised creative direction proposal that resolves the latest independent Design Critic findings while preserving all 20 founder-approved decisions.
- **Relationship to prior artifacts:** This is a new document. It does **not** modify `golden-crumb-refined.md`, `golden-crumb-v2.md`, `golden-crumb-review.md`, `design-critic-review.md`, or any other previous proposal or review.
- **Review source note:** `client-projects/d-bake-studio/quality-reviews/golden-crumb-v2-review.md` was not present in the workspace when this document was prepared. The v2 critic findings applied here are taken from the independent review delivered directly in the conversation. This limitation is stated honestly.
- **Implementation status:** No website code, CSS, JavaScript, final design tokens, component library, asset files, video or deployment have been created or changed.
- **Conceptual and browse-only:** The website remains a concept demonstration. No online ordering, cart, checkout, delivery, account system or invented business data.
- **Founder decisions:** The 20 decisions listed in Section 1 remain approved creative requirements. They shape expression only; they do not override usability, accessibility, privacy, honesty or the ₹0 budget rules.
- **Latest founder-approved change:** The mobile hero structure in Section 4.3 is approved and applied. It does not automatically determine the desktop composition; Section 4.2 reconciles desktop independently.
- **Unresolved assumptions:** Anything not explicitly approved remains unresolved in Section 10. No unresolved item is silently decided here.
- **Contrast honesty:** All colour values below are **candidate values for later verification**. No WCAG pass/fail result or compliance claim is made.
- **External actions:** No publishing, deployment, client contact, paid service, third-party upload or external submission is authorized by this proposal. Both founders must approve each external action separately.

## Inputs Used

- `AGENTS.md`
- `client-projects/d-bake-studio/AGENTS.md`
- `client-projects/d-bake-studio/brief/project-brief.md`
- `client-projects/d-bake-studio/research/market-and-competitor-research.md`
- `client-projects/d-bake-studio/art-direction/golden-crumb-refined.md`
- `client-projects/d-bake-studio/quality-reviews/golden-crumb-review.md`
- `client-projects/d-bake-studio/art-direction/golden-crumb-v2.md`
- Independent v2 review delivered in conversation; referenced file `quality-reviews/golden-crumb-v2-review.md` was not available in the workspace
- Revision plan created in Plan mode: `/home/sailesh/.opencode/plan/golden-crumb-revision-plan.md`

---

## 1. Founder-Approved Decisions Integrated into v3

| # | Approved decision | How v3 expresses it | Guardrail preserved |
|---|---|---|---|
| 1 | Creative direction: Golden Crumb | Golden Crumb remains the single direction, interpreted through the “Quiet Counter” idea. | No replacement with another concept; no blending with Direction 1’s identity. |
| 2 | Mobile homepage: balanced — brand identity, featured product, clear Menu/Visit Us access | v3 applies the approved mobile structure in Section 4.3: Cocoa header, Warm Parchment hero, featured product, clear Menu/Visit access, subtle Buttercream emblem. | No brand-only splash; no utility-only screen; essential navigation not dependent on scrolling. |
| 3 | Photography: typography-led with selective photography | Type-led layout remains the default. Optional photography appears only as a small accent in featured product or desktop hero panel, subject to approval. | No fake “our bakery” stock; no photo required for the design to work. |
| 4 | Brand personality: approachable premium | Premium comes from typography, frame, pacing and care; approachability from plain language and visible practical paths. | No exclusive/boutique tone, hidden practical info or tiny low-contrast text. |
| 5 | Typography: classic editorial | Serif display headlines and a clear sans practical face, with specific label and numeral behaviours. | Legibility and responsive scale before display-expression. |
| 6 | Colour atmosphere: deep and dramatic | Desktop uses one Cocoa anchor panel; mobile uses a Cocoa header. Large editorial type and controlled dark anchors create depth. | Drama must not become low contrast; light-dominant balance retained. |
| 7 | Homepage hero: brand-led | Desktop hero leads with a display brand statement in the Warm Parchment field; mobile leads with editorial headline under the Cocoa header. | Product is a small curated cue, not the hero subject. |
| 8 | Navigation: minimal editorial | Desktop keeps a compact wordmark and few text links; mobile keeps a Cocoa header with wordmark, minimal navigation, visible Visit Us link and distinct labels defined in Section 4.4. | Keyboard operation, visible focus, `aria-expanded`/`aria-controls`, Escape close, focus return. |
| 9 | Product presentation: curated editorial selection | One to three typography-first concept tiles, browse-only, no commerce UI. | No invented prices, no cart, no checkout language, no fake availability. |
| 10 | Signature visual: editorial frame | Fine-line frame/rule system around hero, featured selection and key panels; the oven-score emblem is its single curvilinear interruption. | Frame supports hierarchy; never decorative noise. |
| 11 | Layout: quietly experimental | Controlled asymmetry: offset grids, alternating alignment, large serif against compact sans labels. | Responsive stacking and readable line lengths never sacrificed. |
| 12 | Storytelling: hybrid of concise practical storytelling and visual storytelling | Short honest copy paired with visual rhythm from type, colour, frame and optional imagery. | No long essay, image-only narrative or invented heritage. |
| 13 | Footer: editorial and atmospheric | Dark Cocoa footer with structured links, compact wordmark, practical placeholders and concept notice. | No fake social links or fabricated contact details; contrast to be verified. |
| 14 | Background: alternating light and dark sections | Light-dominant base with intentional Cocoa dark anchors and Buttercream light bands. | Every text/background pair enters the contrast test matrix. |
| 15 | Motion: subtle refined animation with selectively expressive moments | Short fades/small lifts plus one expressive frame/score-line reveal. | Respect `prefers-reduced-motion`; no meaning by motion alone; no autoplay video. |
| 16 | Mobile experience: mobile-adapted editorial | Section 4.3 defines the approved mobile-first structure with adapted type scale, spacing, frame and navigation. | Not a shrunken desktop layout; 44px minimum tap targets; no hover-only interaction. |
| 17 | Logo: wordmark + custom typographic identity | Wordmark is the primary logo with custom spacing/letterform treatment derived from the classic editorial face. | No invented literal bread-logo or assumed agency/client history. |
| 18 | Emblem: abstract editorial symbolism | The oven-score emblem is a small abstract line mark that interrupts the frame; its role is defined in Section 7.3, final artwork unresolved. | Secondary to wordmark; no clip-art or icon-pack pastry symbol. |
| 19 | Colour balance: light-dominant | Warm Parchment is the majority surface; Cocoa is used for mobile header, desktop anchor panel, alternating bands and footer. | Deep/dramatic mood must not become an all-dark experience. |
| 20 | Overall identity: contemporary editorial bakery with warmth from an artistic neighbourhood bakery | Structured modern editorial system with human warmth and craft cues, without rustic cliché. | Avoid sterile minimalism, generic AI bakery patterns and “tasteful premium template” drift. |

---

## 2. How v3 Resolves Critic Findings

### 2.1 Latest v2 review — resolutions

| Latest v2 review finding | v3 resolution |
|---|---|
| **Major: hero composition internally inconsistent across §4.2, §4.3 and §5.2** | Section 4.2 now gives one authoritative desktop composition: a two-part grid only, with the editorial headline in the Warm Parchment field and one small Buttercream emblem inside the Cocoa anchor panel. Section 4.3 gives the founder-approved mobile structure separately. Section 5.2 follows both and does not invent a third hero zone. |
| **Wordmark appears twice and may conflict with minimal editorial navigation** | Desktop header uses a compact utility wordmark; the hero uses a larger display brand statement as a typographic expression of the same identity, not a second logo asset. Mobile uses the wordmark in the Cocoa header only; the hero carries the editorial headline. |
| **Emblem is load-bearing but final form unresolved; distinctiveness still execution-dependent** | Section 7.3 defines the emblem’s intended role and behaviour precisely: a single curvilinear oven-score stroke that interrupts the rectilinear frame, used once per major composition as a quiet signature. It does not invent final artwork; final form remains founder approval item 3 in Section 10.2. v3 does not claim final ownability. |
| **Focus outline, secondary text, hover and disabled values undefined** | Section 6.2 gives candidate rules where safe and Section 6.3 explicitly lists the remaining values as design-system decisions. The contrast matrix in Section 6.4 is then executable without pretending values are already approved. |
| **Cross-references in §2.3 were swapped** | Corrected in Section 2.3 below: interaction states are Section 6.2; deferred verification values are Section 6.3; contrast matrix is Section 6.4. |
| **“Menu” terminology ambiguous: navigation control, Menu page, “See the menu” CTA** | Section 4.4 defines distinct visible labels and accessible names for each. |
| **SEO foundations were only indirectly covered** | Section 4.7 defines content-layer SEO foundations; Section 9.5 defines technical-layer SEO foundations. No production indexing, domain or invented metadata is assumed. |
| **“Deep and dramatic” may render as muted under light-dominant restraint** | v3 adds concrete dark anchors: Cocoa mobile header and Cocoa desktop hero panel, plus dark footer. This remains a visual risk to verify later; v3 does not claim it is resolved by measurement. |
| **Five stacked mobile items and “visible without scrolling” claim unverified** | Section 4.3 states that essential Menu and Visit Us controls live in the header and are immediately accessible. The action group is early in the first viewport where space allows, but no essential navigation depends on it. Device testing is listed as a later quality gate. |

### 2.2 Earlier critical and major findings — still resolved

All four original Critical findings and six Major findings from `golden-crumb-review.md` remain resolved at direction level:

- Colour system no longer contains undefined active roles; Burnt Honey is decorative-only.
- One default exists per CTA/link component state.
- Mobile first-screen priority is fixed by the founder-approved structure.
- Zero-photography design is specified by viewport.
- Microcopy, no-price rule, asset tiers, external boundaries, homepage section gating and neutral claim wording remain in place.

Residual risks remain honest: final contrast verification, final emblem form, and rendered visual distinctiveness are not claimed as complete.

### 2.3 Related corrections and cross-reference check

- Component interaction states are defined in **Section 6.2**.
- Values explicitly deferred to the design system are listed in **Section 6.3**.
- Contrast test matrix is defined in **Section 6.4**.
- Motion interaction note is **Section 6.5**.
- Menu terminology is defined in **Section 4.4**.
- SEO foundations are in **Sections 4.7 and 9.5**.

### 2.4 Evidence trace — competitor observation → design response → residual risk

| Competitor observation, subjective, from research file | Golden Crumb v3 response | Residual risk |
|---|---|---|
| Hart Bageri process video created warmth | Static-first, type-led brand hero; warmth expressed through copy, frame and Cocoa anchor, not video | No process video; warmth depends on language and typography discipline |
| Juno country-selection popup interrupted access | No entry popup, modal or country gate; Menu/Visit available immediately | None intended; recheck during implementation |
| Juno white/blue felt less warm to reviewer | Warm Parchment/Cocoa/Buttercream light-dominant palette | Warmth still depends on execution and any approved imagery |
| Lille people-in-bakery hero felt inviting | Visit Us preview and conceptual “artistic neighbourhood bakery” warmth; no fake people photo | Missing human-photo cue; accepted under zero-photo default |
| Lille gold title had weak contrast over light photo | No text over busy images; solid Cocoa/Warm Parchment panels; contrast matrix required | Must be verified later, not assumed |
| Large whitespace could weaken structure | Whitespace structured by editorial frame and fixed first-screen hierarchy | Risk of “tasteful template” if frame/copy are not distinctive |

### 2.5 What changed from v2

- Applied the founder-approved mobile hero structure as an authoritative mobile spec.
- Reconciled the desktop hero independently into one two-part composition.
- Clarified the oven-score emblem’s role without finalizing its artwork.
- Added explicit design-system decision markers for deferred colour values.
- Fixed cross-references and Menu terminology.
- Added SEO foundations to content and technical requirements.
- Removed any implication that distinctiveness or contrast has already been proven.

---

## 3. Revised Core Concept

### 3.1 Concept

Golden Crumb v3 is **“The Quiet Counter”**: a calm, considered bakery encounter expressed through contemporary editorial design and everyday warmth. The visitor should feel: “This is beautiful, calm, and I can actually walk in.”

### 3.2 Positioning

**Approachable premium.** Premium is care, pacing, refined typography, clear hierarchy and restraint. Approachable is plain language, visible practical paths, warm human cues and no exclusionary tone.

### 3.3 Personality

Warm · calm · considered · delightful · graceful · welcoming.

### 3.4 Intended emotional response

Comfort, gentle delight and trust. The site should invite a real visit without pretending to be a completed bakery website.

### 3.5 Differentiation from Direction 1

Golden Crumb remains the calm, edited, frame-led option: brand-led hero, curated browse-only selection, light-dominant Cocoa/Buttercream rhythm, and a typographic/abstract emblem identity. It is not the lively “morning table” concept.

---

## 4. Homepage and Page Compositions

### 4.1 Site structure

Required pages remain: Home · Our Story · Menu · Visit Us · Contact. No ordering, cart, delivery, account or checkout flow.

### 4.2 Desktop homepage composition — authoritative

The mobile correction does **not** determine desktop. The desktop composition below is independently reconciled with the approved art direction and founder decisions, and is the single authoritative desktop spec for later design-system work.

1. **Header + practical anchor**
   - Warm Parchment header with compact wordmark left; minimal text links right: Our Story, Menu, Visit Us, Contact.
   - Visit Us is visually emphasized as the practical action.
   - Small high-contrast anchor line: “Copenhagen concept bakery · See menu · Plan a visit” using concept wording only.
   - No country popup, newsletter modal or interruption.

2. **Brand-led hero — two-part editorial grid**
   - **Part 1 — Warm Parchment field:** carries the editorial headline in classic serif, a short supporting line, and the CTAs “See the menu” and “Plan your visit.” The brand is led here through a larger display brand statement in the same typographic identity family as the header wordmark; it is a typographic statement, not a second logo asset.
   - **Part 2 — Cocoa anchor panel:** carries the small abstract oven-score emblem in a Buttercream line treatment and, only if approved, a small product/context photo crop. It is the deep/dramatic anchor. It does not carry the headline.
   - The frame wraps the two-part grid. The emblem appears **once** in the hero, inside the Cocoa panel.
   - No text over busy imagery. No separate large Buttercream panel.
   - Section 5.2 supplies the zero-photo behaviour for this exact structure.

3. **Curated featured selection**
   - One to three typography-first concept tiles inside the same frame language.
   - Optional approved photography only inside a tile; no photo required.
   - No prices, cart, availability or fake product facts.

4. **Story / value band — conditional**
   - Short honest copy about care, craft and welcome, or omitted if no approved content exists.
   - Uses a Buttercream light band or a Cocoa dark band as the section rhythm requires.
   - “Read our story” link only when Our Story has approved concept content.

5. **Visit Us preview**
   - Placeholder address/hours and “Plan your visit” action.
   - Directions only as a user-initiated standard HTTPS link after provider approval; no embed.

6. **Footer**
   - Dark Cocoa, light candidate text, structured quick links, compact wordmark, practical placeholders and concept-project notice.
   - No fake social links or fabricated contact data.

**Section rhythm:** light header → light-dominant hero with one Cocoa anchor → light featured selection → conditional dark or Buttercream story band → light Visit Us preview → dark Cocoa footer. Alternation is deliberate but light-dominant overall.

### 4.3 Mobile homepage composition — founder-approved structure

This is the approved mobile structure. It is a composition spec for small screens and is authoritative for mobile.

1. **Cocoa header with wordmark and minimal navigation**
   - Cocoa surface.
   - Compact wordmark.
   - Minimal navigation: a clearly labelled navigation control and a visible Visit Us link.
   - Both controls meet 44px tap targets and are immediately accessible without scrolling.

2. **Warm Parchment hero with editorial headline**
   - Editorial serif headline on Warm Parchment.
   - Short supporting line in compact sans.
   - Example concept copy only: “Good bread, gently made.” Final copy requires founder approval.
   - No repeated logo lockup in the hero; the brand is carried by the header wordmark and the typographic voice.

3. **Featured product with optional photography**
   - One curated concept tile: title plus one short plain-language line.
   - Optional approved photo inside the tile; zero-photo default remains valid.
   - Labeled as concept material internally.

4. **Clear Menu and Visit Us access**
   - A visible action group: “See the menu” to the Menu page and “Plan your visit” to Visit Us.
   - This reinforces the header controls. Essential navigation is already available in Step 1; users do not need to scroll to find Menu or Visit Us.
   - Distinguish these labels from the navigation control as defined in Section 4.4.

5. **Buttercream emblem as subtle supporting detail**
   - A small Buttercream oven-score line mark placed adjacent to the headline or featured tile.
   - It is not a separate large panel and not a second visual anchor.
   - It repeats the same abstract mark used on desktop, scaled down for mobile.

Stacking rules: single column; frame adapts to narrower margins; no hover-only interactions; tap targets at least 44px; no oversized mobile poster type. The “visible without scrolling” claim is limited to the header-level Menu/Visit controls; exact first-viewport fit requires later device testing.

### 4.4 Navigation and “Menu” terminology

| Element | Visible label | Accessible name / role | Meaning |
|---|---|---|---|
| Navigation toggle | “Menu” with minimal icon | “Open navigation” / “Close navigation”; controls a drawer labelled “Site navigation” | Opens the site navigation drawer. Not the bakery menu page. |
| Header navigation link | “Menu” | “Bakery menu page” | Goes to the Menu page. |
| Hero/feature CTA | “See the menu” | “Browse the bakery menu” | Goes to the Menu page. |
| Visit control | “Visit Us” / “Plan your visit” | “Visit Us page” | Goes to Visit Us. |

This keeps the minimal editorial surface while preventing screen-reader and user confusion between navigation, the bakery page and the CTA.

### 4.5 Other pages

- **Our Story:** Short sections on what is baked, how it is cared for, and what to expect when visiting. No founding year, awards, family history or sourcing claims.
- **Menu:** Browse-only category list; name + short description; no prices, cart, quantities or checkout language. Placeholder state must be labeled, not presented as real items.
- **Visit Us:** Placeholder address/hours clearly marked; user-initiated map link only after approval; no embed.
- **Contact:** Static email/phone/address placeholders; `mailto:`/phone links default; no form backend in MVP; no fake social links.

### 4.6 Approachable-premium microcopy guide

| Situation | Do | Don’t |
|---|---|---|
| Headline | Plain, warm, sensory but calm: “Good bread, gently made.” | “Exclusive collection”, “Reserve your indulgence”, luxury-lifestyle language. |
| CTA | “See the menu”, “Plan your visit”, “Read our story”. | “Shop now”, “Discover the experience”, urgency or scarcity cues. |
| Menu description | One clear sentence: ingredient, texture or category in everyday words. | Invented sourcing, freshness cadence, prices or dietary claims. |
| Visit language | “Find us”, “Opening hours”, “Plan your visit”; placeholders labeled. | Invented address, hours, parking, accessibility or neighbourhood claims. |
| Seasonal note | “Seasonal selection” / “Changes over time”. | “Changes with the week” or “fresh today” unless confirmed. |
| Price presentation | Omit price field entirely by default. | Fake “from €X”, hidden-price-as-luxury tone or a broken empty price column. |

### 4.7 SEO foundations — content layer

SEO is treated as structural and conceptual only. No production domain, indexing status or ranking claim is assumed.

- Each page has a descriptive, concept-safe title and meta description; wording remains placeholder until founders approve final copy.
- One H1 per page with a logical heading order.
- Internal link text is meaningful: “See the menu”, “Plan your visit”, “Read our story”; no “click here”.
- “Copenhagen” remains a concept location phrase, not an indexed business-address claim.
- Image alt text and filenames, if assets are ever approved, are descriptive and honest.
- No keyword stuffing, hidden text, fabricated testimonials, awards or statistics.
- Footer and Contact placeholders must not be presented as verified business facts.

---

## 5. Complete Zero-Photography Design

### 5.1 Default assumption

For the concept demo, **zero approved photography is acceptable and sufficient**. Type-led Mode B is the default, not a degraded backup. Decisions 3 and 10 make typography and the editorial frame a complete visual system.

### 5.2 Zero-photo hero behaviour by viewport

- **Desktop:** Use the authoritative two-part grid in Section 4.2. Warm Parchment field carries headline, support and CTAs; Cocoa anchor panel carries the small Buttercream oven-score emblem. With no photo, the Cocoa panel remains a clean dark anchor with the emblem as its only mark. No empty image well, no broken image icon and no “image coming soon” placeholder.
- **Mobile:** Use the approved structure in Section 4.3. Cocoa header; Warm Parchment headline; typography-first featured tile; clear Menu/Visit controls; small Buttercream emblem as supporting detail. No separate large emblem panel.
- **Frame:** Fine-line frame wraps the hero and featured selection; consistent weight and spacing; structural, not decorative noise.
- **Rhythm:** Alternating light/dark surfaces, typographic scale, frame, spacing and one restrained motion moment provide visual interest.
- **Selective photo addition:** Only as an optional small crop inside the desktop Cocoa panel or the mobile featured tile, with approval. It never becomes the structural hero.

### 5.3 Product cards without photography

- Typography-first: item/category name, one-line description, frame/rule structure.
- No generic icon packs and no cheap clip-art.
- Custom line SVGs are optional only if a consistent set is approved; otherwise use no icons.
- One clearly labeled concept tile is sufficient for MVP; do not invent multiple fake products to fill space.

### 5.4 Visual rhythm without photography

- Cocoa header on mobile and Cocoa anchor panel on desktop against Warm Parchment fields.
- Buttercream light bands for secondary sections and the small emblem detail.
- Editorial frame as recurring structure.
- Serif/sans scale contrast and compact practical labels.
- Controlled asymmetry and generous but purposeful whitespace.
- One restrained expressive motion moment.

### 5.5 Minimum viable demo asset set

- **0 photos:** Acceptable and sufficient for MVP concept demo.
- **1 photo:** Optional enhancement only if licensed, approved and used as a small side accent; never the structural hero.
- **2 photos:** Upper bound for MVP enhancement, same approval rules.
- **3–6 photos / photoshoot set:** Aspirational future wishlist only, not an MVP requirement.

Any free stock source requires licence verification, attribution review if applicable and founder approval. Stock must never be presented as D Bake Studio’s own bakery or product. No video is part of the concept MVP.

### 5.6 Selective photography option

If approved photography exists later, it must remain supportive: natural warm light, honest crops, product detail or welcoming context, no harsh filters, no text embedded in images, responsive sizing, lazy loading for non-hero images, width/height attributes, meaningful alt text or empty alt for decorative use.

---

## 6. Candidate Colour Roles and Interaction Rules — To Verify Later

> These are candidate roles and verification instructions, **not final design tokens**. No CSS variables or token names are defined. No WCAG pass/fail or compliance claim is made.

### 6.1 Candidate colour roles

| Role | Candidate value | Status / use rule |
|---|---|---|
| Primary dark anchor / default text | Cocoa `#3B2A22` | Candidate for headings, body text on light surfaces, primary button fill, header, anchor panel and footer. Verify all pairs. |
| Primary light background / exact light-on-dark text | Warm Parchment `#FAF7F2` | Candidate for main background and for text on Cocoa. Replaces vague “near-white”. |
| Secondary light surface | Buttercream `#F2E6C9` | Candidate accent band, small emblem line and panel detail. Not a text colour on light surfaces. |
| Decorative accent only | Burnt Honey `#B8793E` | Rules and large decorative marks only. Never body text, small labels, link colour or button fill in MVP. |
| Structural neutral | Soft Crust `#D9CFC2` | Dividers/borders only. Check non-text visibility where it defines a component boundary. |
| Removed | Berry/Plum `#7A4A4A` | Removed as in refined direction; no undefined accent. |
| Removed | “Deep Honey TBD” | Removed from active roles. If ever wanted, propose and verify later. |

Light-dominant balance: Warm Parchment/Buttercream surfaces are the majority; Cocoa is used for mobile header, desktop hero anchor, alternating bands and footer. Deep/dramatic atmosphere comes from contrast, scale and frame — not from making the whole site dark.

### 6.2 Interaction defaults

| Component / state | Light surface rule | Dark surface rule |
|---|---|---|
| Link, default | Cocoa text + underline | Warm Parchment text + underline |
| Link, hover | Same verified pair; underline weight or border thickness changes, not hue | Same verified pair; underline weight changes |
| Link, visited | Cocoa + underline; no new hue introduced | Warm Parchment + underline |
| Link, focus-visible | Candidate Cocoa outline, 2px with offset, on Warm Parchment/Buttercream | Candidate Warm Parchment outline, 2px with offset, on Cocoa |
| Primary button, default | Cocoa background + Warm Parchment text | Cocoa background + Warm Parchment text |
| Primary button, hover | Same verified pair; border/underline or background emphasis changes, not hue | Same verified pair; subtle border/underline change |
| Primary button, active | Same pair; pressed treatment via border/scale/opacity, not new hue | Same pair |
| Primary button, focus-visible | Candidate Cocoa/Warm Parchment outline as appropriate, 2px with offset | Candidate Warm Parchment outline, 2px with offset |
| Primary button, disabled | Reduced opacity with legible boundary; exact opacity deferred to design system | Same |
| Input, default | Cocoa text on Warm Parchment; visible border candidate to verify | Not expected in MVP; verify separately if added |
| Input, focus | Border/outline change + visible focus; no colour-only meaning | Not expected in MVP |
| Input, error | Text + icon/border change; plain-language message; verify | Not expected in MVP |
| Helper text | Secondary-text rule from Section 6.3; verify | Warm Parchment or verified secondary candidate; verify |

Colour is never the only state indicator. Underline, border, weight or icon change accompanies colour.

### 6.3 Values explicitly deferred to design-system decisions

The following are **not approved at direction level** and must be resolved during the design-system phase with actual contrast checks:

| Item | Direction-level rule | Status |
|---|---|---|
| Focus-outline colour | Candidate Cocoa on light surfaces, Warm Parchment on Cocoa; 2px with offset | Design-system decision; verify on all surfaces |
| Secondary-text colour | Prefer Cocoa with reduced size/weight rather than a new hue; do not use Burnt Honey | Design-system decision; exact colour/opacity to verify |
| Hover treatment specifics | Change underline weight or border thickness within the verified base pair; no new hue | Design-system decision; exact treatment to verify |
| Disabled opacity | Reduced opacity with a still-legible boundary and state label | Design-system decision; exact opacity to verify |
| Soft Crust boundary contrast | Decorative divider only unless verified for non-text component boundaries | Design-system decision; verify where used as input/control boundary |

No pairing is approved until measured.

### 6.4 Contrast test matrix — verification only

Test every pair/state with a contrast checker during the design-system phase:

- Body text on Warm Parchment and Buttercream.
- Secondary text on Warm Parchment and Buttercream.
- Headings on Warm Parchment, Buttercream and Cocoa.
- Links: default / hover / visited / focus on light and dark.
- Primary button: default / hover / active / focus / disabled.
- Focus outline visibility on Warm Parchment, Buttercream and Cocoa.
- Input border, input text, placeholder, helper text and error state on light surfaces.
- Header and footer links on their actual backgrounds.
- Soft Crust boundary visibility where it defines a control or input.
- Any scrim used if an image is ever present.

### 6.5 Motion interaction note

Subtle motion only: short fades, small positional shifts and one expressive frame/score-line reveal. `prefers-reduced-motion` must be respected. No autoplay video. No meaning conveyed only by animation.

---

## 7. Typography, Wordmark and Abstract Emblem

### 7.1 Typography direction

- **Candidate pairing:** Libre Baskerville for editorial display headings; Source Sans 3 for body, UI, menus, hours and labels. Licence and availability must be confirmed at implementation.
- **Classic-editorial behaviour:** Calm oversized serif headlines; compact sans practical labels; short serif italic pull quotes only, maximum one or two lines.
- **Numerals:** Tabular-style treatment for opening hours and menu data when real data exists; no invented values.
- **Line length:** Readable measure for body copy; no long italic blocks; no long all-caps text. Small spaced caps may be used sparingly for labels.
- **Line height:** Warm, generous body leading; headings remain calm rather than poster-like on mobile.
- **Fallbacks:** Serif and sans fallbacks defined; `font-display: swap` when implemented.
- **Font sourcing:** Self-hosted licensed files preferred. Google Fonts only as an explicitly approved external request; verify terms and privacy implications at use time.

### 7.2 Wordmark

- The wordmark is the primary logo.
- Custom typographic identity is derived from the classic editorial serif: adjusted spacing, weight and letterform feel.
- Header uses a compact utility wordmark on desktop; mobile uses a compact wordmark in the Cocoa header.
- Desktop hero uses a larger display brand statement in the same identity family, not a second logo asset.
- No literal bread icon, no invented agency identity and no assumed client history.
- Wordmark treatment details require founder approval; no final lockup is created here.

### 7.3 Abstract emblem — role and behaviour

- **Concept:** A small abstract oven-score mark derived from bread scoring and the editorial frame.
- **Distinctive behaviour:** It is the single curvilinear stroke in an otherwise rectilinear frame system. It interrupts or terminates a rule rather than sitting as a badge or icon.
- **Placement:** Desktop: once inside the Cocoa hero anchor panel in a Buttercream line treatment. Mobile: once as a small Buttercream supporting detail near the headline or featured tile, never a separate large panel.
- **Motion:** The same stroke may be revealed in the single expressive motion moment; no meaning depends on that motion.
- **Not:** a literal loaf, pastry illustration, clip-art, generic bakery icon, seal, stamp or large decorative panel.
- **Status:** This defines role and behaviour only. Final artwork is unresolved and requires founder approval. v3 does not claim final visual ownability.

---

## 8. Editorial Frame and Motion Language

### 8.1 Editorial frame

- A consistent fine-line rule system wraps the hero, featured selection and key panels.
- Frame weight, inset spacing and corner treatment are consistent across desktop and mobile.
- The oven-score emblem is the single controlled interruption of this frame.
- It is the primary signature move and must remain recognisable in zero-photo Mode B.
- It supports hierarchy and composition; it is never decorative noise.

### 8.2 Motion language

- Subtle, refined motion: short fades, small lifts and restrained transitions.
- One selectively expressive moment: the editorial-frame or oven-score line reveal.
- `prefers-reduced-motion` respected; no essential meaning carried by animation.
- No autoplay video, no parallax dependency and no motion that obscures practical information.

---

## 9. Content, Accessibility and Technical Boundaries

### 9.1 Content rules

- No invented address, opening hours, phone, email, prices, testimonials, awards, statistics, product facts, photography or video.
- All missing details remain clearly labeled placeholders.
- “Copenhagen” language remains conceptual until verified.
- Seasonal wording stays neutral: “Seasonal selection” / “Changes over time”.
- No freshness, availability or dietary claims unless supplied and approved.
- Browse-only throughout: no cart, quantity, checkout, ordering or account language.
- No fake social links; show only when real URLs are provided.

### 9.2 Accessibility baseline

- Target WCAG AA through verification, not assertion.
- Contrast verification first, using the Section 6.4 matrix.
- No text over busy images; solid panels or verified scrims only.
- Full keyboard operation for navigation, drawer, buttons and links.
- Visible focus states on light and Cocoa surfaces.
- Mobile drawer: `aria-expanded`, `aria-controls`, Escape close, focus return and no off-screen focus leaks.
- One H1 per page; logical heading order; `header`, `nav`, `main`, `footer` landmarks; skip link.
- Meaningful alt text for informative images; empty alt for decorative images.
- 44px minimum tap targets; no hover-only interactions.
- Distinct navigation, page-link and CTA labels per Section 4.4.
- `prefers-reduced-motion` respected.
- Forms are out of MVP; if added later, visible labels, required indication, clear errors and autocomplete rules apply.

### 9.3 Technical and MVP boundaries

**In scope:**
- Static, lightweight website: semantic HTML, modest CSS, minimal JavaScript only for accessible menu/motion.
- Required pages only.
- Responsive desktop and mobile layouts with separately defined authoritative compositions.
- Browse-only content with clearly labeled concept placeholders.
- Local/internal work only.

**Out of scope:**
- CMS, backend, database, account system, cart, checkout, delivery flow or online ordering.
- Contact form backend.
- Embedded map, analytics, tracking pixels, ad scripts or third-party widgets.
- Autoplay video.
- Paid subscriptions, domains, hosting purchases, APIs or paid trials.
- Publication, deployment or external delivery without both founders’ approval.
- Secrets or private client data in source code or repositories.

### 9.4 External dependency rules

| Dependency | MVP boundary | Approval needed |
|---|---|---|
| Fonts | Prefer self-hosted licensed font files. Google Fonts only as explicitly approved external request; verify licence/terms at use time. | Both founders if using Google Fonts or any external font request. |
| Map | Standard user-initiated HTTPS link only. Provider not selected here. No embed. | Both founders for provider choice and privacy check. |
| Photography | No real photos available. Zero-photo default; approved free placeholders only if licence/source verified and labeled concept. | Both founders for any source/use. |
| Video | No video in MVP; no autoplay. | Both founders for any future video. |
| Contact | Static details + `mailto:`/phone. No form endpoint. | Both founders for any real contact data or future form service. |
| Hosting/deployment | Local/internal only. | Both founders before any live deployment. |

### 9.5 SEO foundations — technical layer

- Critical content must be present in crawlable static HTML, not inserted only by JavaScript.
- Semantic headings, landmarks and internal links support discoverability and accessibility together.
- Page titles and meta descriptions are concept placeholders until copy and real business details are approved.
- No production domain, canonical URL, sitemap submission, indexing request or analytics is assumed in MVP.
- Lightweight assets, responsive images and no heavy third-party widgets support performance.
- No hidden text, cloaking, doorway pages or fabricated local-business data.
- If the concept is ever published, founders must approve domain, metadata, indexing and any external SEO service first.

### 9.6 Quality gates before later work

- Contrast verification first, using the Section 6.4 matrix.
- Keyboard and focus testing for navigation and interactive elements.
- Mobile and desktop layout checks against Sections 4.2 and 4.3.
- Distinct-label check for navigation toggle, Menu page and “See the menu” CTA.
- Broken-link and asset check.
- Performance and crawlability check where possible.
- Independent design critique after implementation.
- Critical and major defects addressed before presentation.
- Test results recorded truthfully; unperformed tests labeled as not performed.

---

## 10. Approved Decisions vs Unresolved Assumptions

### 10.1 Approved

The 20 decisions in Section 1 remain approved creative requirements for v3. They are not open for silent reinterpretation. The mobile structure in Section 4.3 is also founder-approved.

### 10.2 Unresolved — require founder approval

1. **Final copy and headlines:** Example lines are concept placeholders; founders approve final wording and tone.
2. **Wordmark treatment:** Custom typographic identity details require approval; no agency or client history assumed.
3. **Emblem final form:** The role and behaviour are approved as direction, but the specific mark requires proposal and approval. It is load-bearing for zero-photo distinctiveness.
4. **Language:** English-only remains the default concept assumption; confirm if Danish or bilingual content is needed.
5. **Prices:** Default is to omit price fields. Confirm whether a neutral approved label such as “Available in store” is preferred later. Never invent prices.
6. **Real business details:** Address, opening hours, email, phone and map destination remain placeholders until provided and approved.
7. **Map provider:** User-initiated standard link only; provider choice needs founder approval and privacy review.
8. **Font source:** Self-hosted licensed files preferred; explicit founder decision needed if Google Fonts external requests are used.
9. **Photography/assets:** No approved assets exist. Any source, licence and use requires founder approval; zero-photo default is acceptable.
10. **Seasonal/story content:** Decide whether conditional sections are included with approved concept content or omitted to avoid placeholder bloat.
11. **Motion intensity:** One expressive moment approved in principle; exact treatment requires proposal and reduced-motion verification.
12. **Physical visit accessibility information:** Entrance, seating or queue details are unknown and must not be invented; include only if supplied.
13. **External actions:** Publishing, deployment, client contact, proposals, paid services and sharing client/project material externally each require explicit approval from both founders.
14. **SEO metadata wording:** Titles, descriptions and any future domain/canonical decisions remain conceptual placeholders until founders approve copy and real business details.

---

## 11. Readiness and Next Steps

v3 is ready for another independent design-critic evaluation. It is **not** ready for implementation.

1. Independent Design Critic reviews this v3 proposal against the latest findings.
2. Founders resolve or explicitly delegate the unresolved items in Section 10, especially emblem final form, wordmark treatment, font source, map provider, language, price-label policy, conditional sections and SEO metadata.
3. Both founders give explicit approval of the final direction.
4. Only after approval: begin design-system work with contrast verification first, then typography scale, spacing and component rules.
5. Implementation, testing and further criticism follow the project workflow in `AGENTS.md`.
6. No external action occurs without both founders’ approval.

**End of v3 proposal. No website implemented. No code, CSS, final design tokens, assets or video created.**
