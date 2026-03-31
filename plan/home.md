# Home Page — Component Architecture Plan

## Page Overview

- **Page slug:** `/`
- **Mobile Figma:** https://www.figma.com/design/8fcikepAEGGdv2MD4VpO3Q/Experimental-Untitled-UI?node-id=85-17251&m=dev
- **Desktop Figma:** https://www.figma.com/design/8fcikepAEGGdv2MD4VpO3Q/Experimental-Untitled-UI?node-id=85-16278&m=dev
- **Description:** A public-facing marketing homepage for Untitled UI that introduces the product, highlights key analytics features, builds trust with logos and a testimonial, answers common questions, shows growth metrics, and closes with a strong free-trial call to action.

---

## Component Hierarchy

### Page Layout

```text
src/app/page.tsx
├── Header (Common, already rendered by root layout)
├── HeroSection
├── LogoStripSection
├── FeaturesOverviewSection
├── TestimonialSection
├── AdvancedFeaturesSection
├── FAQSection
├── StatsSection
├── TrialSection
└── Footer (Common)
```

The homepage is a long-form marketing page with distinct full-width bands. Content flows from product promise to proof, then deeper feature education, then objection handling, then metrics, and finally conversion. The header is already provided by the root layout, while the footer should be rendered as the final page block unless it is later moved into the global layout.

---

### Component: HeroSection
- **Path:** `src/components/Homepage/HeroSection/HeroSection.tsx`
- **Type:** Server Component
- **Description:** The opening hero block introducing the product with a badge, headline, supporting copy, two primary actions, and a large dashboard mockup.

- **What the user sees (visual description — NO CSS values):**
  - Clean white introductory area directly below the site header
  - Small announcement badge above the headline with a compact highlighted label and a short product update message
  - Large centered headline emphasizing analytics and growth
  - Short supporting paragraph beneath the headline
  - Two call-to-action controls: a primary sign-up action and a secondary demo action with a play icon
  - Large product dashboard mockup anchored below the text, acting as the visual centerpiece

- **Responsive behavior (human-readable):**
  - **Mobile:** Content is tightly stacked in a single centered column. The primary and secondary actions become full-width and stack vertically. The mockup scales down and sits in a shorter framed area below the text.
  - **Desktop:** The headline area expands into a wider centered content block. The actions sit in a single horizontal row, and the dashboard mockup becomes much larger and more prominent.
  - Notable changes: action order differs between viewports, with the primary action appearing first on mobile and the secondary action appearing first on desktop.

- **Functionality / Interactivity:**
  - Announcement badge is clickable if wired to a feature page or anchor
  - Demo action can open a video modal or route to a demo page
  - Sign-up action routes to the trial or registration destination
  - No local state required in the section itself if links remain simple

- **Content:**
  - Badge label: “New feature”
  - Badge message: “Check out the team dashboard”
  - Heading: “Beautiful analytics to grow smarter”
  - Supporting copy describing self-serve analytics for conversion, engagement, and retention
  - Actions: “Sign up” and “Demo”
  - Product image: large analytics dashboard on a laptop-style mockup

- **Assets required:**
  - Large dashboard mockup image
  - Brand logo mark and wordmark for the shared header
  - Play icon for the demo action
  - Menu icon for the mobile header

- **Sub-components:**
  - Optional `HeroAnnouncementBadge`
  - Optional `HeroActions`
  - Optional `HeroMockup`

- **Accessibility notes:**
  - Use `<section>` with the page’s main heading as `<h1>`
  - Demo control must have accessible text and not rely on the icon alone
  - Mockup image needs meaningful alt text describing the analytics dashboard preview
  - Header navigation should remain keyboard accessible on both desktop and mobile

---

### Component: LogoStripSection
- **Path:** `src/components/Homepage/LogoStripSection/LogoStripSection.tsx`
- **Type:** Server Component
- **Description:** A trust-building partner logo band showing well-known customer or partner brands below the hero.

- **What the user sees (visual description — NO CSS values):**
  - Minimal white section with a short centered trust statement above a row or grid of company logos
  - Logos are visually balanced, muted, and evenly spaced
  - The block acts as a quiet proof point between the hero and feature content

- **Responsive behavior (human-readable):**
  - **Mobile:** Logos break into multiple rows with two logos per row, centered within the section.
  - **Desktop:** Logos display in a single horizontal row with even spacing across the container.
  - Notable changes: the trust statement remains centered on both viewports while only the logo arrangement changes.

- **Functionality / Interactivity:**
  - Static unless logos are later linked to case studies or partner pages

- **Content:**
  - Intro line: “Join 4,000+ companies already growing”
  - Logos: Layers, Sisyphus, Circooles, Catalog, Quotient

- **Assets required:**
  - Five partner logo assets, best implemented as reusable SVG logo components or static SVG files

- **Sub-components:**
  - Optional `PartnerLogo`

- **Accessibility notes:**
  - If logos are decorative, use empty alt text and hide redundant labels
  - If logos become links, each requires a descriptive accessible name
  - Use list semantics if rendered as a collection of brands

---

### Component: FeaturesOverviewSection
- **Path:** `src/components/Homepage/FeaturesOverviewSection/FeaturesOverviewSection.tsx`
- **Type:** Server Component
- **Description:** A broad feature summary section presenting six product capabilities in a structured grid.

- **What the user sees (visual description — NO CSS values):**
  - White section with a small category label above a strong section heading and supportive paragraph
  - Six feature cards using a consistent visual pattern: soft highlighted icon container, medium-weight feature title, and short descriptive copy
  - Simple, airy presentation designed to scan quickly

- **Responsive behavior (human-readable):**
  - **Mobile:** Features stack as a single column of centered items.
  - **Desktop:** Features arrange into a neat multi-column grid across two rows.
  - Notable changes: alignment remains centered, but the number of columns increases significantly on larger screens.

- **Functionality / Interactivity:**
  - Static content only in the current design
  - No state management required

- **Content:**
  - Section label: “Features”
  - Section heading about analytics feeling like it is from the future
  - Supporting copy about product and growth analytics
  - Six feature entries covering shared inboxes, instant answers, reporting, customer connection, integrations, and support team quality

- **Assets required:**
  - Six feature icons, best implemented as React SVG components in `src/components/Homepage/icons/FeatureIcons.tsx`

- **Sub-components:**
  - `FeatureCard`

- **Accessibility notes:**
  - Use `<section>` and a nested heading hierarchy with `<h2>` for the section title
  - Render the feature list as a semantic list for easier screen-reader navigation
  - Decorative icons should be hidden from assistive technology if the text fully describes the feature

---

### Component: TestimonialSection
- **Path:** `src/components/Homepage/TestimonialSection/TestimonialSection.tsx`
- **Type:** Server Component
- **Description:** A centered testimonial band reinforcing credibility with a quote, brand attribution, and author identity.

- **What the user sees (visual description — NO CSS values):**
  - Light neutral background separating it from surrounding white sections
  - Centered partner logo above a prominent quote
  - Small circular avatar beneath the quote followed by the speaker name and role
  - Quiet, editorial presentation with generous whitespace

- **Responsive behavior (human-readable):**
  - **Mobile:** Quote and attribution remain fully centered in a narrow stack.
  - **Desktop:** The section stays centered but expands in width, making the quote feel more spacious and more editorial.
  - Notable changes: the quote becomes much more visually dominant on desktop.

- **Functionality / Interactivity:**
  - Static content only

- **Content:**
  - Quote describing how Untitled is used to kick-start every new project
  - Attribution: Candice Wu, Product Manager at Sisyphus
  - Sisyphus logo above the quote

- **Assets required:**
  - Sisyphus logo asset
  - Candice Wu avatar image

- **Sub-components:**
  - None required, though `TestimonialAttribution` could be extracted

- **Accessibility notes:**
  - Use `<section>` and consider `<blockquote>` with a nested `<cite>` for semantic quotation markup
  - Avatar needs descriptive alt text naming the speaker

---

### Component: AdvancedFeaturesSection
- **Path:** `src/components/Homepage/AdvancedFeaturesSection/AdvancedFeaturesSection.tsx`
- **Type:** Server Component
- **Description:** A deeper feature section combining product mockups with three advanced capability callouts and supporting links.

- **What the user sees (visual description — NO CSS values):**
  - White section with a feature badge, larger section title, and supporting paragraph
  - A large visual composition mixing a desktop screen preview with a phone mockup layered in front or beside it
  - Three feature summaries beneath the visual, each with an icon, short title, descriptive text, and a lightweight “Learn more” text action
  - This section feels more product-demo oriented than the earlier overview grid

- **Responsive behavior (human-readable):**
  - **Mobile:** The phone mockup becomes the dominant visual, with the larger desktop preview simplified or cropped into a compact presentation. Feature items stack in a single column below.
  - **Desktop:** The phone and desktop mockups are composed together as a showcase centerpiece. The three feature callouts sit in one horizontal row underneath.
  - Notable changes: mobile prioritizes the phone-focused framing while desktop presents a richer layered product scene.

- **Functionality / Interactivity:**
  - “Learn more” actions can route to detailed feature pages or anchors
  - No client-side interactivity required in the base design

- **Content:**
  - Section badge: “Features”
  - Heading about cutting-edge features for advanced analytics
  - Supporting copy about trusted product and growth analytics
  - Three feature items covering team inboxes, instant answers, and team reports

- **Assets required:**
  - Desktop analytics mockup image
  - Mobile analytics mockup image
  - Three supporting feature icons
  - Decorative background shape used behind the mobile mockup on smaller screens

- **Sub-components:**
  - `AdvancedFeatureCard`
  - Optional `AdvancedFeaturesMockup`

- **Accessibility notes:**
  - Visual mockups need meaningful alt text if informative, or empty alt text if duplicated by nearby copy
  - Text links must remain clearly focusable and descriptive

---

### Component: FAQSection
- **Path:** `src/components/Homepage/FAQSection/FAQSection.tsx`
- **Type:** Client Component
- **Description:** A question-and-answer section with one expanded item, several collapsed items, and a contact prompt card beneath.

- **What the user sees (visual description — NO CSS values):**
  - White section with centered heading and supporting copy
  - Vertical list of frequently asked questions separated by subtle dividers
  - First question shown expanded with answer text visible
  - Remaining items shown collapsed with plus icons
  - A soft background contact card at the bottom featuring a small overlapping avatar group, short support message, and a call-to-action button

- **Responsive behavior (human-readable):**
  - **Mobile:** FAQ items span the available width in a single column. The support card content is tightly stacked and centered.
  - **Desktop:** FAQ list remains centered in a narrower reading column, while the support card gets more breathing room and a broader layout.
  - Notable changes: content width tightens on desktop to improve readability instead of stretching across the full container.

- **Functionality / Interactivity:**
  - Accordion expand/collapse behavior for question items
  - Icons switch between expanded and collapsed states
  - Keyboard support needed for toggling answers
  - “Get in touch” action routes to support or contact

- **Content:**
  - Heading: “Frequently asked questions”
  - Supporting copy about product and billing questions
  - Questions include free trial, plan changes, cancellation, invoices, billing, and account email changes
  - Contact card heading: “Still have questions?”
  - Contact card body invites the user to chat with the team
  - CTA: “Get in touch” 

- **Assets required:**
  - Expand and collapse icons
  - Three small support avatars for the contact card

- **Sub-components:**
  - `FAQItem`
  - Optional `FAQContactCard`

- **Accessibility notes:**
  - Use semantic accordion patterns with buttons controlling associated content panels
  - Provide `aria-expanded`, `aria-controls`, and unique IDs for each item
  - Ensure support avatars do not create redundant noise for screen readers if decorative

---

### Component: StatsSection
- **Path:** `src/components/Homepage/StatsSection/StatsSection.tsx`
- **Type:** Server Component
- **Description:** A metrics-driven proof section combining launch messaging, four performance stats, and a supporting office image.

- **What the user sees (visual description — NO CSS values):**
  - White section introducing launch speed and business growth
  - Short section label and heading followed by explanatory copy
  - Four headline metrics emphasizing customer scale, return on investment, downloads, and reviews
  - Supporting office or workspace photo adding realism to the otherwise data-heavy layout
  - Strong contrast between bold numeric values and lighter descriptive text

- **Responsive behavior (human-readable):**
  - **Mobile:** Heading, metrics, and image stack vertically, with each metric taking its own row. The photo appears at the bottom.
  - **Desktop:** The section becomes a two-column layout. Metrics occupy the left side in a compact grid, while the workspace photo sits on the right.
  - Notable changes: the image moves from the end of the section on mobile to a side-by-side supporting role on desktop.

- **Functionality / Interactivity:**
  - Static content only

- **Content:**
  - Section label: “Launch faster”
  - Heading: “Build something great”
  - Supporting copy about shipping and growing faster
  - Metrics: global customers, return on investment, downloads, and reviews
  - Supporting office image

- **Assets required:**
  - Office or workspace photo

- **Sub-components:**
  - `StatItem`

- **Accessibility notes:**
  - Use list semantics for the metrics if practical
  - Image needs descriptive alt text about the workspace scene
  - Maintain readable association between each number and its label/description

---

### Component: TrialSection
- **Path:** `src/components/Homepage/TrialSection/TrialSection.tsx`
- **Type:** Server Component
- **Description:** A closing conversion block encouraging the user to start a free trial, followed by the site footer.

- **What the user sees (visual description — NO CSS values):**
  - Light neutral background with centered heading and short support line
  - Two final calls to action: a primary button to start and a secondary action to learn more
  - Minimal, conversion-focused composition with clear visual separation from the footer below

- **Responsive behavior (human-readable):**
  - **Mobile:** Actions stack vertically and span the available width.
  - **Desktop:** Actions sit side-by-side and remain centered beneath the copy.
  - Notable changes: mobile prioritizes tap-friendly stacked controls while desktop uses a more compact horizontal action row.

- **Functionality / Interactivity:**
  - “Get started” routes to sign-up or trial flow
  - “Learn more” routes to a pricing, features, or product details page
  - No local state required

- **Content:**
  - Heading: “Start your free trial”
  - Supporting copy about joining growing startups
  - CTAs: “Get started” and “Learn more”

- **Assets required:** None unique to this section

- **Sub-components:** None required

- **Accessibility notes:**
  - Use `<section>` with a clear heading
  - Ensure button text remains explicit even without surrounding context

---

### Component: Footer
- **Path:** `src/components/Common/Footer/Footer.tsx`
- **Type:** Server Component
- **Description:** A large shared footer containing grouped navigation links, the brand mark, and copyright text.

- **What the user sees (visual description — NO CSS values):**
  - White footer with a large multi-column link area
  - Link groups organized by product, company, resources, use cases, social, and legal
  - Divider above the bottom bar
  - Brand logo and copyright at the base
  - One link includes a small “New” badge

- **Responsive behavior (human-readable):**
  - **Mobile:** Link groups break into a multi-row two-column arrangement, followed by the brand row below.
  - **Desktop:** Link groups display in a wide multi-column layout across the page, with brand and copyright aligned on a single bottom row.
  - Notable changes: the footer becomes significantly denser and more grid-like on larger screens.

- **Functionality / Interactivity:**
  - Standard navigation links only
  - No client state required

- **Content:**
  - Footer categories and link labels shown in the Figma design
  - Brand mark and copyright text

- **Assets required:**
  - Shared brand logo assets

- **Sub-components:**
  - `FooterLinkColumn`
  - Optional `FooterBottomBar`

- **Accessibility notes:**
  - Use `<footer>` as the root element
  - Group columns with headings for screen-reader clarity
  - Social links need descriptive accessible names if linked

---

## Shared / Reusable Components

| Component | Status | Notes |
|---|---|---|
| `src/components/Common/Header/Header.tsx` | Existing | Already rendered in the root layout; should visually match the homepage design for both mobile and desktop navigation states |
| `src/components/Common/Footer/Footer.tsx` | Needed for this page | Footer folder exists but implementation is still required to match the homepage design |
| `src/components/Common/BrandLogo/BrandLogo.tsx` | Existing | Reuse for shared header and footer branding |
| `src/components/Common/Divider/` | Available | Can be used for repeated horizontal dividers between major sections if consistent with the design |
| `src/components/Homepage/icons/FeatureIcons.tsx` | Existing | Should hold the homepage feature icon set used across overview and advanced feature sections |
| `src/components/Common/icons/UIIcons.tsx` | Existing | Suitable for shared header, FAQ, and action icons if the needed shapes already exist |

---

## Assets Manifest

| Asset Name | Type | Source Node | Destination Path |
|---|---|---|---|
| hero-dashboard-mockup.png | Raster | `85:10090` | `public/images/home/hero/hero-dashboard-mockup.png` |
| partner-logo-layers.svg | SVG Logo | `85:17274` / `85:16298` | `public/images/home/logos/partner-logo-layers.svg` or shared logo component |
| partner-logo-sisyphus.svg | SVG Logo | `85:17308` / `85:16326` | `public/images/home/logos/partner-logo-sisyphus.svg` or shared logo component |
| partner-logo-circooles.svg | SVG Logo | `85:17279` / `85:16298` | `public/images/home/logos/partner-logo-circooles.svg` |
| partner-logo-catalog.svg | SVG Logo | `85:17281` / `85:16298` | `public/images/home/logos/partner-logo-catalog.svg` |
| partner-logo-quotient.svg | SVG Logo | `85:17284` / `85:16298` | `public/images/home/logos/partner-logo-quotient.svg` |
| testimonial-candice-wu.png | Raster | `85:17311` / `85:16329` | `public/images/home/testimonial/candice-wu.png` |
| advanced-features-desktop-mockup.png | Raster | `85:16344` | `public/images/home/advanced-features/advanced-features-desktop-mockup.png` |
| advanced-features-mobile-mockup.png | Raster | `85:17325` / `85:16345` | `public/images/home/advanced-features/advanced-features-mobile-mockup.png` |
| faq-support-avatar-1.png | Raster | `85:17349` / `85:16368` | `public/images/home/faq/support-avatar-1.png` |
| faq-support-avatar-2.png | Raster | `85:17350` / `85:16369` | `public/images/home/faq/support-avatar-2.png` |
| faq-support-avatar-3.png | Raster | `85:17351` / `85:16370` | `public/images/home/faq/support-avatar-3.png` |
| stats-workspace-photo.png | Raster | `85:17373` / `85:16393` | `public/images/home/stats/stats-workspace-photo.png` |
| feature-icons | SVG Icons | `85:17298`–`85:17303`, `85:16315`–`85:16321` | `src/components/Homepage/icons/FeatureIcons.tsx` |
| faq-toggle-icons | SVG Icons | `85:17340`–`85:17345`, `85:16359`–`85:16364` | `src/components/Common/icons/UIIcons.tsx` or a homepage-specific icon file |

---

## Implementation Notes

- The current homepage route in `src/app/page.tsx` is only a placeholder and should compose the homepage sections in the order listed above.
- `FAQSection` should be the only required Client Component in the current design because of accordion behavior. All other sections can remain Server Components unless interaction is added later.
- The design includes a footer, but the current root layout only renders the header. Decide whether the footer belongs in the page route or should be promoted into the global layout for consistency across routes.
- The current workspace already has homepage component folders matching the Figma sections. Reuse those exact folder names to stay aligned with the project structure.
- Keep the header behavior consistent with the design: expanded navigation on desktop and a compact menu trigger on mobile.
- The mobile and desktop hero use different action ordering. Preserve that behavior intentionally rather than assuming a single shared order.
- The FAQ support card avatars appear decorative and can likely be hidden from assistive technology if the surrounding text already conveys the necessary meaning.
- No third-party library is required for the current homepage plan. Native React state is sufficient for the accordion if implemented in the next phase.
- Use `next/image` for raster assets and React SVG components or static SVG files for logos and icons, following the project standards.
