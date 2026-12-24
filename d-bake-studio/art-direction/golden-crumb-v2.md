# D Bake Studio — Golden Crumb v2: Revised Creative Direction Proposal

## Status and Boundaries

- **Project:** D Bake Studio — conceptual portfolio project. Not a commissioned client project.
- **Deliverable:** Revised creative direction proposal (v2) for Golden Crumb, built from the complete founder-approved decisions, the revision plan, and the independent Design Critic review.
- **Relationship to prior artifacts:** This document is a new proposal. It does **not** modify `golden-crumb-refined.md`, `golden-crumb-review.md`, or any other previous review. It is intended to supersede the refined proposal as the current direction under review.
- **Implementation status:** No website code, CSS, JavaScript, final design tokens, component library, asset files, or deployment have been created or changed.
- **Conceptual and browse-only:** The website remains a concept demonstration. No online ordering, cart, checkout, delivery, account system, or invented business data.
- **Founder decisions:** The 20 decisions listed in Section 1 are treated as approved creative requirements. They shape expression only; they do not override usability, accessibility, privacy, honesty, or the ₹0 budget rules.
- **Unresolved assumptions:** Anything not explicitly approved is marked as unresolved in Section 10. No unresolved item is silently decided here.
- **Contrast honesty:** All colour values below are **candidate values for later verification**. No WCAG pass/fail result or compliance claim is made.
- **External actions:** No publishing, deployment, client contact, paid service, third-party upload, or external submission is authorized by this proposal. Both founders must approve each external action separately.

## Inputs Used

- `AGENTS.md`
- `client-projects/d-bake-studio/AGENTS.md`
- `client-projects/d-bake-studio/brief/project-brief.md`
- `client-projects/d-bake-studio/research/market-and-competitor-research.md`
- `client-projects/d-bake-studio/art-direction/golden-crumb-refined.md`
- `client-projects/d-bake-studio/quality-reviews/golden-crumb-review.md`
- Revision plan created in Plan mode: `/home/sailesh/.opencode/plan/golden-crumb-revision-plan.md`

---

## 1. Founder-Approved Decisions Integrated into v2

| # | Approved decision | How v2 expresses it | Guardrail preserved |
|---|---|---|---|
| 1 | Creative direction: Golden Crumb | Golden Crumb remains the single direction, interpreted through the “Quiet Counter” idea. | No replacement with another concept; no blending with Direction 1’s identity. |
| 2 | Mobile homepage: balanced — brand identity, featured product, clear Menu/Visit Us access | Mobile first screen carries wordmark, one curated product cue, and visible Menu + Visit controls together. | No brand-only splash; no utility-only screen that hides brand or product. |
| 3 | Photography: typography-led with selective photography | Type-led layout is the default. Photography is an optional small accent, not a structural dependency. | No fake “our bakery” stock; no photo required for the design to work. |
| 4 | Brand personality: approachable premium | Premium comes from typography, frame, pacing and care; approachability from plain language and visible practical paths. | No exclusive/boutique tone, hidden practical info, or tiny low-contrast text. |
| 5 | Typography: classic editorial | Serif display headlines and a clear sans practical face, with specific label and numeral behaviours. | Legibility and responsive scale before display-expression. |
| 6 | Colour atmosphere: deep and dramatic | Cocoa anchor panels, large editorial type, and deliberate dark bands create depth. | Drama must not become low contrast; light-dominant balance retained. |
| 7 | Homepage hero: brand-led | Hero leads with wordmark/brand statement, not a product photograph. | Product may appear only as a small curated cue. |
| 8 | Navigation: minimal editorial | Wordmark left, few text links right; mobile compact header with Menu + Visit; accessible drawer. | Keyboard operation, visible focus, `aria-expanded`/`aria-controls`, Escape close, focus return. |
| 9 | Product presentation: curated editorial selection | Small edited set of featured items/categories, browse-only, no commerce UI. | No invented prices, no cart, no checkout language, no fake availability. |
| 10 | Signature visual: editorial frame | Fine-line frame/rule system around hero, featured selection and key panels becomes the recognisable signature. | Frame supports hierarchy; never decorative noise. |
| 11 | Layout: quietly experimental | Controlled asymmetry: offset grids, alternating alignment, large serif against compact sans labels. | Responsive stacking and readable line lengths never sacrificed. |
| 12 | Storytelling: hybrid of concise practical storytelling and visual storytelling | Short honest copy paired with visual rhythm from type, colour, frame and optional imagery. | No long essay, image-only narrative, or invented heritage. |
| 13 | Footer: editorial and atmospheric | Dark Cocoa footer with structured links, wordmark, practical placeholders and concept notice. | No fake social links or fabricated contact details; contrast to be verified. |
| 14 | Background: alternating light and dark sections | Light-dominant base with intentional Cocoa dark anchor sections and Buttercream light bands. | Every text/background pair enters the contrast test matrix. |
| 15 | Motion: subtle refined animation with selectively expressive moments | Short fades/small lifts plus one expressive frame/score-line reveal. | Respect `prefers-reduced-motion`; no meaning by motion alone; no autoplay video. |
| 16 | Mobile experience: mobile-adapted editorial | Editorial language reflowed for small screens: type scale, spacing, frame and first-screen hierarchy designed mobile-first. | Not a shrunken desktop layout; 44px minimum tap targets; no hover-only interaction. |
| 17 | Logo: wordmark + custom typographic identity | Wordmark is the primary logo, with custom spacing/letterform treatment derived from the classic editorial face. | No invented literal bread-logo or assumed agency/client history. |
| 18 | Emblem: abstract editorial symbolism | Small abstract mark derived from frame/oven-score line supports the wordmark. | Secondary to wordmark; no clip-art or icon-pack pastry symbol. |
| 19 | Colour balance: light-dominant | Warm Parchment is the majority surface; Cocoa is used for anchors, alternation and footer. | Deep/dramatic mood must not become an all-dark experience. |
| 20 | Overall identity: contemporary editorial bakery with warmth from an artistic neighbourhood bakery | Structured modern editorial system with human warmth and craft cues, without rustic cliché. | Avoid sterile minimalism, generic AI bakery patterns, and “tasteful premium template” drift. |

---

## 2. How v2 Resolves the Independent Design Critic Findings

### 2.1 Critical findings — resolved

**Critical 1 — Colour system not testable/token-ready.**  
v2 removes the undefined “Deep Honey / darker verified honey variant” from all active roles. Honey is not a text, link or button colour. Cocoa and Warm Parchment are the only default text/anchor pair. “Near-white” is replaced by an exact candidate value, Warm Parchment `#FAF7F2`, for testing. Section 6 defines a required contrast test matrix. No token is finalized.

**Critical 2 — Primary CTA and link colour rules conflict.**  
v2 sets one default per component: primary button = Cocoa background + Warm Parchment text; links = Cocoa underline on light surfaces, Warm Parchment underline on dark surfaces. Burnt Honey is decorative-only in MVP. Hover, active and focus states change underline weight, border or background within the same verified pair rather than introducing a new unverified hue.

**Critical 3 — Mobile-first practical priority unresolved.**  
v2 fixes the exact first-screen order in Section 4.3. Header/brand access is first; a mandatory practical cue is the visible Visit Us action plus a clearly conceptual location line. Real opening hours replace that line only when verified and approved; no hours are invented.

**Critical 4 — Mode B no-photo fallback under-specified.**  
v2 defines a complete zero-photo composition in Section 5: editorial frame, brand-led type grid, Buttercream accent block, abstract oven-score/frame emblem as visual anchor, readable line measure, and typography-first product cards. Generic icon packs are excluded; custom SVG is optional only if consistent and approved. Minimum viable demo asset set is zero photos.

### 2.2 Major findings — resolved

**Major 5 — “Approachable Premium” voice not operationalized.**  
Section 4.5 adds a microcopy do/don’t guide. Price rule: omit price fields entirely by default. If founders later approve wording, a neutral label such as “Available in store” may be used. No boutique secrecy tone and no invented prices.

**Major 6 — Distinctiveness relies on execution, not a concrete signature system.**  
v2 fixes two signature behaviours: the editorial frame used consistently, and a typographic system of calm oversized serif headlines, compact sans practical labels and tabular-style numeral treatment for hours/menu data when real data exists. One restrained expressive motion moment — frame/score-line reveal — is added. These work in zero-photo Mode B.

**Major 7 — Asset plan not realistic enough for concept demo.**  
The aspirational 3–6 image photo set is removed from MVP requirements. Section 5.5 defines zero photos as acceptable, one optional approved image, two as upper bound, and 3–6 as a future wishlist only.

**Major 8 — External-service boundaries need tightening.**  
Section 9.3 blocks form backends, map embeds, analytics and unapproved third-party requests. Static `mailto:`/phone details are the MVP default. Map is a user-initiated standard HTTPS link only, provider pending founder approval. Fonts default to self-hosted licensed files; Google Fonts only with explicit founder approval and privacy note.

**Major 9 — Homepage section count risks placeholder bloat.**  
Section 4.2 reduces the homepage to required sections: header/practical anchor, brand-led hero, curated featured selection entry, Visit Us preview, footer. Story teaser, seasonal note and expanded signature bakes are conditional and omitted unless approved concept content exists. One clearly labeled concept tile satisfies the featured-product requirement.

**Major 10 — Small wording/claim risks remain.**  
v2 replaces “changes with the week” with neutral “Seasonal selection” / “Changes over time” wording. “Copenhagen” copy remains explicitly conceptual until verified. No freshness, hours, location, pricing or availability claims are stated as fact.

### 2.3 Related specific corrections absorbed

- Component interaction states are defined in Section 6.3.
- Contrast test matrix is defined in Section 6.4.
- Evidence trace from competitor research is added in Section 2.4.
- Menu empty/placeholder state and static-contact default are included in Sections 4.4 and 9.1.
- Self-hosted-versus-Google font choice is recorded as unresolved in Section 10, not silently assumed.

### 2.4 Evidence trace — competitor observation → design response → residual risk

| Competitor observation, subjective, from research file | Golden Crumb v2 response | Residual risk |
|---|---|---|
| Hart Bageri process video created warmth | Static-first, type-led brand hero; process warmth expressed through copy/frame, not video | No process video; warmth depends on language and typography discipline |
| Juno country-selection popup interrupted access | No entry popup, modal or country gate; Menu/Visit available immediately | None intended; recheck during implementation |
| Juno white/blue felt less warm to reviewer | Warm Parchment/Cocoa/Buttercream light-dominant palette | Warmth still depends on execution and any approved imagery |
| Lille people-in-bakery hero felt inviting | Visit Us preview and conceptual “artistic neighbourhood bakery” warmth; no fake people photo | Missing human-photo cue; accepted under zero-photo default |
| Lille gold title had weak contrast over light photo | No text over busy images; solid Cocoa/Parchment panels; contrast matrix required | Must be verified later, not assumed |
| Large whitespace could weaken structure | Whitespace structured by editorial frame and fixed first-screen hierarchy | Risk of “tasteful template” if frame/copy are not distinctive |

### 2.5 What changed from the refined proposal

- Colour system made testable by removing undefined active roles and fixing one CTA/link default.
- Mobile first screen changed from a conditional list to a fixed balanced order.
- Mode B changed from a loose fallback to a complete zero-photo design system.
- Homepage section set reduced and conditional sections gated by approved content.
- Approachable-premium voice operationalized with microcopy rules and a no-price policy.
- External-service boundaries tightened, with font/map/photo/form decisions explicitly gated.
- Founder-approved decisions separated from unresolved assumptions.

---

## 3. Revised Core Concept

### 3.1 Concept

Golden Crumb v2 is **“The Quiet Counter”**: a calm, considered bakery encounter expressed through contemporary editorial design and everyday warmth. The visitor should feel: “This is beautiful, calm, and I can actually walk in.”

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

### 4.2 Desktop homepage composition

The desktop page is a light-dominant editorial sequence with intentional dark anchors and a consistent fine-line frame.

1. **Header + practical anchor**
   - Wordmark left; minimal text links right: Our Story, Menu, Visit Us, Contact.
   - Visit Us is visually emphasized as the practical action.
   - A small, high-contrast anchor line beneath or inline: “Copenhagen concept bakery · See menu · Plan a visit” using concept wording only.
   - No country popup, newsletter modal or interruption.

2. **Brand-led hero**
   - Two-part editorial grid inside the signature frame.
   - One Cocoa anchor panel carries the wordmark/brand statement and abstract emblem; one Warm Parchment field carries headline, short supporting line and CTAs.
   - Headline is classic editorial serif; supporting line and labels are compact sans.
   - No text over busy imagery. If an approved photo is ever used, it is a small crop inside the anchor panel, never the hero subject.
   - CTAs: “See the menu” primary, “Plan your visit” secondary.

3. **Curated featured selection**
   - One to three typography-first concept tiles, framed, with item/category name and one-line description.
   - No photo required. No prices, no cart, no availability claims.
   - Frame and alignment create an edited counter-display feeling rather than a product grid.

4. **Story / value band — conditional**
   - Short honest copy about care, craft and welcome, or omitted if no approved content exists.
   - Uses a Buttercream light band or a Cocoa dark band as the section rhythm requires.
   - Ends with “Read our story” only when the Our Story page has approved concept content.

5. **Visit Us preview**
   - Practical details first: address placeholder, hours placeholder, “Plan your visit” action.
   - Directions are a standard user-initiated link only after provider approval; no embed.
   - Placeholder wording is clearly conceptual.

6. **Footer**
   - Dark Cocoa, light candidate text, structured quick links, wordmark, practical placeholders and concept-project notice.
   - No fake social links or fabricated contact data.

**Section rhythm:** light header → light-dominant hero with Cocoa anchor → light featured selection → conditional dark or Buttercream story band → light Visit Us preview → dark Cocoa footer. Alternation is deliberate but light-dominant overall.

### 4.3 Mobile homepage composition — exact first-screen order

Designed for decisions 2 and 16:

1. **Header / brand identity:** Wordmark with custom typographic treatment, plus minimal Menu control and visible Visit Us link. Both controls meet 44px tap target.
2. **Brand-led hero headline:** Classic editorial serif headline on Warm Parchment, with a small Cocoa emblem/brand band adjacent or above. Example concept copy only: “Good bread, gently made.” Final copy requires founder approval.
3. **Featured product cue:** One curated concept tile — title plus one short plain-language line. No photo required. Labeled as concept material internally.
4. **Primary CTA:** “See the menu” (browse-only).
5. **Practical cue / Visit access:** “Plan your visit” plus a compact concept line such as “Copenhagen concept bakery.” Real opening hours replace this only when verified and approved.

Stacking rules: sections simplify to a single column; editorial frame adapts to narrower margins; no hover-only interactions; tap targets at least 44px; no oversized mobile poster type; practical cue remains visible without scrolling through placeholder content.

### 4.4 Other pages

- **Our Story:** Short sections on what is baked, how it is cared for, and what to expect when visiting. No founding year, awards, family history or sourcing claims.
- **Menu:** Browse-only category list; name + short description; no prices, cart, quantities or checkout language. If content is placeholder, show a labeled concept state rather than fake items.
- **Visit Us:** Placeholder address/hours clearly marked; user-initiated map link only after approval; no embed.
- **Contact:** Static email/phone/address placeholders; `mailto:`/phone links default; no form backend in MVP; no fake social links.

### 4.5 Approachable-premium microcopy guide

| Situation | Do | Don’t |
|---|---|---|
| Headline | Plain, warm, sensory but calm: “Good bread, gently made.” | “Exclusive collection”, “Reserve your indulgence”, luxury-lifestyle language. |
| CTA | “See the menu”, “Plan your visit”, “Read our story”. | “Shop now”, “Discover the experience”, urgency or scarcity cues. |
| Menu description | One clear sentence: ingredient, texture or category in everyday words. | Invented sourcing, freshness cadence, prices or dietary claims. |
| Visit language | “Find us”, “Opening hours”, “Plan your visit”; placeholders labeled. | Invented address, hours, parking, accessibility or neighbourhood claims. |
| Seasonal note | “Seasonal selection” / “Changes over time”. | “Changes with the week” or “fresh today” unless confirmed. |
| Price presentation | Omit price field entirely by default. | Fake “from €X”, hidden-price-as-luxury tone, or an empty price column that looks broken. |

---

## 5. Complete Zero-Photography Design

### 5.1 Default assumption

For the concept demo, **zero approved photography is acceptable and sufficient**. Type-led Mode B is the default, not a degraded backup. Decisions 3 and 10 make typography and the editorial frame a complete visual system.

### 5.2 Zero-photo hero composition

- **Structure:** Desktop uses a two-part editorial grid; mobile stacks the same parts in the Section 4.3 order.
- **Brand anchor:** Wordmark/brand statement is the focal point, carried on a Cocoa anchor panel with the abstract emblem in a light candidate colour.
- **Type block:** Large classic-editorial serif headline, short plain-language supporting line, primary and secondary CTAs. Maximum line length kept to a readable measure; no mobile poster extremes.
- **Accent block:** Buttercream panel containing the abstract oven-score/frame emblem as the visual anchor. This replaces an image completely.
- **Editorial frame:** Fine-line frame wraps the hero and featured selection; consistent weight and spacing; structural, not decorative noise.
- **Rhythm without photos:** Alternating light/dark surfaces, typographic scale, frame, spacing and one restrained motion moment provide visual interest.
- **Zero-image case:** No empty image well, no broken image icon, no “image coming soon” placeholder. The Buttercream panel and emblem carry the composition.

### 5.3 Product cards without photography

- Typography-first: item/category name, one-line description, frame/rule structure.
- No generic icon packs and no cheap clip-art.
- Custom line SVGs are optional only if a consistent set is approved; otherwise use no icons.
- One clearly labeled concept tile is sufficient for MVP; do not invent multiple fake products to fill space.

### 5.4 Visual rhythm without photography

- Cocoa inset panels against Warm Parchment fields.
- Buttercream light bands for secondary sections.
- Editorial frame as recurring structure.
- Serif/sans scale contrast and compact practical labels.
- Controlled asymmetry and generous but purposeful whitespace.
- One restrained expressive motion moment.

### 5.5 Minimum viable demo asset set

- **0 photos:** Acceptable and sufficient for MVP concept demo.
- **1 photo:** Optional enhancement only if licensed, approved and used as a small side accent; never the structural hero.
- **2 photos:** Upper bound for MVP enhancement, same approval rules.
- **3–6 photos / photoshoot set:** Aspirational future wishlist only, not an MVP requirement.

Any free stock source requires licence verification, attribution review if applicable, and founder approval. Stock must never be presented as D Bake Studio’s own bakery or product.

### 5.6 Selective photography option

If approved photography exists later, it must remain supportive: natural warm light, honest crops, product detail or welcoming context, no harsh filters, no text embedded in images, responsive sizing, lazy loading for non-hero images, width/height attributes, meaningful alt text or empty alt for decorative use. No autoplay video in MVP.

---

## 6. Candidate Colour Roles and Interaction Rules — To Verify Later

> These are candidate roles and verification instructions, **not final design tokens**. No CSS variables or token names are defined. No WCAG pass/fail or compliance claim is made.

### 6.1 Candidate colour roles

| Role | Candidate value | Status / use rule |
|---|---|---|
| Primary dark anchor / default text | Cocoa `#3B2A22` | Candidate for headings, body text on light surfaces, primary button fill, footer background. Verify all pairs. |
| Primary light background / exact light-on-dark text | Warm Parchment `#FAF7F2` | Candidate for main background and for text on Cocoa. Replaces vague “near-white”. |
| Secondary light surface | Buttercream `#F2E6C9` | Candidate accent band/panel. Use with Cocoa text only after verification. Not a text colour on light. |
| Decorative accent only | Burnt Honey `#B8793E` | Rules, frame accents, large decorative marks only. Never body text, small labels, link colour or button fill in MVP. |
| Structural neutral | Soft Crust `#D9CFC2` | Dividers/borders only. Check non-text visibility where it defines a control or input boundary. |
| Removed | Berry/Plum `#7A4A4A` | Removed as in refined direction; no undefined accent. |
| Removed | “Deep Honey TBD” | Removed from active roles. If a darker honey is ever wanted, propose and verify it later. |

Light-dominant balance: Warm Parchment/Buttercream surfaces are the majority; Cocoa is used for hero depth, alternating bands, and footer. Deep/dramatic atmosphere comes from contrast, scale and frame — not from making the whole site dark.

### 6.2 Interaction defaults

| Component / state | Light surface rule | Dark surface rule |
|---|---|---|
| Link, default | Cocoa text + underline | Warm Parchment text + underline |
| Link, hover | Same pair; underline thickens or background tint changes within verified pair | Same pair; underline thickens |
| Link, visited | Cocoa + underline; no new hue introduced | Warm Parchment + underline |
| Link, focus-visible | High-contrast outline candidate, 2px, with offset; exact value verify later | High-contrast outline candidate, 2px, with offset; exact value verify later |
| Primary button, default | Cocoa background + Warm Parchment text | Cocoa background + Warm Parchment text |
| Primary button, hover | Same verified pair; subtle background/underline/border change | Same verified pair; subtle change |
| Primary button, active | Same pair; pressed treatment via border/scale/opacity, not new hue | Same pair |
| Primary button, focus-visible | Visible outline outside button; exact value verify later | Visible outline outside button; exact value verify later |
| Primary button, disabled | If used, reduced opacity while keeping boundary/state legible; verify | Same |
| Input, default | Cocoa text on Warm Parchment; visible border candidate verify | Not expected in MVP; verify separately if added |
| Input, focus | Border/outline change + visible focus; no colour-only meaning | Not expected in MVP |
| Input, error | Text + icon/border change; plain-language message; verify | Not expected in MVP |
| Helper text | Cocoa or verified secondary candidate; verify | Warm Parchment or verified secondary candidate; verify |

Colour is never the only state indicator. Underline, border, weight or icon change accompanies colour.

### 6.3 Contrast test matrix — verification only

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

No pairing is approved until measured. Burnt Honey remains decorative only during this pass.

### 6.4 Motion interaction note

Subtle motion only: short fades, small positional shifts, and one expressive frame/score-line reveal. `prefers-reduced-motion` must be respected. No autoplay video. No meaning conveyed only by animation.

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
- No literal bread icon, no invented agency identity, no assumed client history.
- Wordmark treatment details require founder approval; no final lockup is created here.

### 7.3 Abstract emblem

- Small abstract mark derived from the editorial frame or the oven-score line.
- Symbolic, not literal: no pastry illustration, no clip-art, no generic bakery icon.
- Secondary to the wordmark; used sparingly in hero accent blocks,footer and section anchors.
- Final emblem form requires founder approval.

---

## 8. Editorial Frame and Motion Language

### 8.1 Editorial frame

- A consistent fine-line rule system wraps the hero, featured selection and key panels.
- Frame weight, inset spacing and corner treatment are consistent across desktop and mobile.
- It is the primary signature move and must remain recognisable in zero-photo Mode B.
- It supports hierarchy and composition; it is never decorative noise.

### 8.2 Motion language

- Subtle, refined motion: short fades, small lifts, restrained transitions.
- One selectively expressive moment: an editorial-frame or oven-score line reveal.
- `prefers-reduced-motion` respected; no essential meaning carried by animation.
- No autoplay video, no parallax dependency, no motion that obscures practical information.

---

## 9. Content, Accessibility and Technical Boundaries

### 9.1 Content rules

- No invented address, opening hours, phone, email, prices, testimonials, awards, statistics, product facts or assets.
- All missing details remain clearly labeled placeholders.
- “Copenhagen” language remains conceptual until verified.
- Seasonal wording stays neutral: “Seasonal selection” / “Changes over time”.
- No freshness, availability or dietary claims unless supplied and approved.
- Browse-only throughout: no cart, quantity, checkout, ordering or account language.
- No fake social links; show only when real URLs are provided.

### 9.2 Accessibility baseline

- Target WCAG AA through verification, not assertion.
- Contrast verification first, using the Section 6.3 matrix.
- No text over busy images; solid panels or verified scrims only.
- Full keyboard operation for navigation, drawer, buttons and links.
- Visible focus states on light and Cocoa surfaces.
- Mobile drawer: `aria-expanded`, `aria-controls`, Escape close, focus return, no off-screen focus leaks.
- One H1 per page; logical heading order; `header`, `nav`, `main`, `footer` landmarks; skip link.
- Meaningful alt text for informative images; empty alt for decorative images.
- 44px minimum tap targets; no hover-only interactions.
- `prefers-reduced-motion` respected.
- Forms are out of MVP; if added later, visible labels, required indication, clear errors and autocomplete rules apply.

### 9.3 Technical and MVP boundaries

**In scope:**
- Static, lightweight website: semantic HTML, modest CSS, minimal JavaScript only for accessible menu/motion.
- Required pages only.
- Responsive desktop and mobile layouts.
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
| Contact | Static details + `mailto:`/phone. No form endpoint. | Both founders for any real contact data or future form service. |
| Hosting/deployment | Local/internal only. | Both founders before any live deployment. |

### 9.5 Quality gates before later work

- Contrast verification first, using the Section 6.3 matrix.
- Keyboard and focus testing for navigation and interactive elements.
- Mobile and desktop layout checks.
- Broken-link and asset check.
- Performance check where possible.
- Independent design critique after implementation.
- Critical and major defects addressed before presentation.
- Test results recorded truthfully; unperformed tests labeled as not performed.

---

## 10. Approved Decisions vs Unresolved Assumptions

### 10.1 Approved

The 20 decisions in Section 1 are approved creative requirements for v2. They are not open for silent reinterpretation.

### 10.2 Unresolved — require founder approval

1. **Final copy and headlines:** Example lines are concept placeholders; founders approve final wording and tone.
2. **Wordmark treatment:** Custom typographic identity details require approval; no agency or client history assumed.
3. **Emblem final form:** Abstract editorial symbolism approved as a direction; specific mark still needs proposal and approval.
4. **Language:** English-only remains the default concept assumption; confirm if Danish or bilingual content is needed.
5. **Prices:** Default is to omit price fields. Confirm whether a neutral approved label such as “Available in store” is preferred later. Never invent prices.
6. **Real business details:** Address, opening hours, email, phone and map destination remain placeholders until provided and approved.
7. **Map provider:** User-initiated standard link only; provider choice needs founder approval and privacy review.
8. **Font source:** Self-hosted licensed files preferred; explicit founder decision needed if Google Fonts external requests are used.
9. **Photography/assets:** No approved assets exist. Any source, licence and use requires founder approval; zero-photo default is acceptable.
10. **Seasonal/story content:** Decide whether conditional sections are included with approved concept content or omitted to avoid placeholder bloat.
11. **Motion intensity:** One expressive moment approved in principle; exact treatment requires proposal and reduced-motion verification.
12. **Physical visit accessibility information:** Entrance, seating or queue details unknown and must not be invented; include only if supplied.
13. **External actions:** Publishing, deployment, client contact, proposals, paid services and sharing client/project material externally each require explicit approval from both founders.

---

## 11. Readiness and Next Steps

This v2 proposal is ready for independent design-critic evaluation. It is **not** ready for implementation.

1. Independent Design Critic reviews this v2 proposal.
2. Founders resolve or explicitly delegate the unresolved items in Section 10.
3. Both founders give explicit approval of the final direction.
4. Only after approval: begin design-system work with contrast verification first, then typography scale, spacing and component rules.
5. Implementation, testing and further criticism follow the project workflow in `AGENTS.md`.
6. No external action occurs without both founders’ approval.

**End of revised proposal. No website implemented. No code, CSS, final design tokens or assets created.**
