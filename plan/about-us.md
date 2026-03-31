# About Us — Component Architecture Plan

## Page Overview

- **Page slug:** `/about-us`
- **Mobile Figma:** https://www.figma.com/design/8fcikepAEGGdv2MD4VpO3Q/Experimental-Untitled-UI?node-id=1-9987&m=dev
- **Desktop Figma:** https://www.figma.com/design/8fcikepAEGGdv2MD4VpO3Q/Experimental-Untitled-UI?node-id=1-10424&m=dev
- **Description:** A public-facing "About Us" page presenting the company story, key metrics, pricing plans, and the team. The page is purely informational with no user authentication or dynamic data requirements.

---

## Component Hierarchy

### Page Layout

```
app/about-us/page.tsx
├── Header (Common)              ← reusauble, but not implemented yet , need to implement this one
├── HeroSection                  ← AboutUs-specific
├── MetricsSection               ← AboutUs-specific
├── PricingSection               ← AboutUs-specific
└── TeamSection                  ← AboutUs-specific (folder exists, files missing)
```

The page route file `app/about-us/page.tsx` needs to be created. It imports and composes all four section components within a `<main>` element.

---

### Component: HeroSection

- **Path:** `src/components/AboutUs/HeroSection/HeroSection.tsx`
- **Type:** Server Component
- **Description:** The topmost content section of the page — a full-width, centered page introduction block sitting directly below the site header.

- **What the user sees (visual description):**
  - White background across the full viewport width with generous vertical padding
  - Content is horizontally centered
  - A small, semibold purple eyebrow label ("About us") sits at the top
  - Directly below it is a large, bold dark heading: "About the company"
  - A single-line muted gray supporting sentence below the heading: "Learn more about the company and the team behind it."
  - No images, icons, or buttons in this section

- **Responsive behavior:**
  - **Mobile:** The eyebrow, heading, and subtitle are all centered and occupy full width; the heading is noticeably smaller than on desktop
  - **Desktop:** The content block is constrained to a narrower centered column (roughly two-thirds of the container width); the heading is significantly larger — it reads as a prominent display-scale title

- **Functionality / Interactivity:** None — purely static markup

- **Content:**
  - Eyebrow: "About us"
  - Heading: "About the company"
  - Subtitle: "Learn more about the company and the team behind it."

- **Assets required:** None

- **Sub-components:** None

- **Accessibility notes:** Use `<section>` as the outer wrapper. The heading should be `<h1>` (it is the main page heading). The supporting text is a `<p>`.

---

### Component: MetricsSection

- **Path:** `src/components/AboutUs/MetricsSection/MetricsSection.tsx`
- **Type:** Server Component
- **Description:** A full-width section with a light gray background that showcases company impact metrics alongside a large office/workspace hero image.

- **What the user sees (visual description):**
  - Light gray background spanning the full viewport width with generous vertical padding
  - On desktop: a clean two-column layout — a tall, square-cropped workplace photograph occupies the left column; the right column contains all the text and metrics
  - The right column opens with a small purple eyebrow label: "We've helped hundreds of companies"
  - Below the eyebrow is a large, prominent dark heading spanning multiple lines: "We're only just getting started on our journey"
  - Below the heading is a 2×2 grid of metric items, each consisting of a large bold purple number/value on top and a smaller dark label beneath:
    - "400+" / "Projects completed"
    - "600%" / "Return on investment"
    - "10k" / "Global downloads"
    - "200+" / "5-star reviews"
  - The metric numbers are displayed in a distinct display-scale purple type that draws the eye immediately
  - On mobile: an additional supporting paragraph appears below the eyebrow/heading text (not present on desktop): "Everything you need to build modern UI and great products…"

- **Responsive behavior:**
  - **Mobile:** Content stacks vertically — the text block (eyebrow, heading, supporting paragraph) appears first at the top, followed by the four metrics listed one per row, and the office photograph appears at the bottom as a rectangular image
  - **Desktop:** Side-by-side two-column layout — photo on the left taking roughly half the section width, text and metrics on the right; the metrics are arranged in a 2-column, 2-row grid rather than a single column stack; no supporting paragraph is shown on desktop

- **Functionality / Interactivity:** None — static content

- **Content:**
  - Eyebrow: "We've helped hundreds of companies"
  - Heading: "We're only just getting started on our journey"
  - Supporting paragraph (mobile only): "Everything you need to build modern UI and great products. We've done all the heavy lifting so you don't have to — the perfect starting point for any project."
  - Metrics: 400+ Projects completed, 600% Return on investment, 10k Global downloads, 200+ 5-star reviews
  - Image: Office/workspace interior photograph

- **Assets required:**
  | Asset | Type | Source Node | Destination Path |
  |---|---|---|---|
  | office.jpg | Raster image | `1:10436` (desktop) / `1:10012` (mobile) | `public/images/about-us/office.jpg` |

- **Sub-components:** None (metric items are rendered inline within the section)

- **Accessibility notes:** Use `<section>` as outer wrapper. The office image must have a descriptive `alt` text (e.g., "A bright, modern office workspace"). Metric numbers are presentational and do not require special ARIA treatment, but the label beneath each should be in close DOM proximity so screen readers read them together. Use `next/image` with `fill` inside a positioned container for the office photo on desktop, and explicit `width`/`height` on mobile.

---

### Component: PricingSection

- **Path:** `src/components/AboutUs/PricingSection/PricingSection.tsx`
- **Type:** Server Component
- **Description:** A centered pricing comparison section presenting two tiers — Basic and Pro — with feature lists and call-to-action buttons.

- **What the user sees (visual description):**
  - White section background with a visible drop shadow on the section container, giving it a slightly elevated, card-like feel distinct from adjacent sections
  - Centered purple bold heading: "Simple, transparent pricing"
  - Smaller centered muted subtitle: "Choose the plan that works best for your productivity needs. Upgrade or downgrade at any time."
  - Two pricing cards side-by-side (desktop) or stacked (mobile):
    - **Basic card:** White background, subtle border and shadow, name "Basic" centered at top, price "$9" with "/month" suffix, three feature rows each prefixed by a small checkmark icon, a white/outlined "Get Started" button at the bottom
    - **Pro card:** White background, a more prominent/darker border, a "Most Popular" pill badge in purple that floats above the top edge of the card, name "Pro" centered at top, price "$19" with "/month" suffix, three feature rows each prefixed by a small checkmark icon, a filled purple "Get Started" button at the bottom
  - The Pro card is visually distinguished from Basic through its border weight, the "Most Popular" badge, and the filled button color

- **Responsive behavior:**
  - **Mobile:** The two cards stack vertically — Basic card on top, Pro card below; each card fills the full content width; the heading and subtitle also wrap to more lines due to the narrower viewport
  - **Desktop:** Both cards sit side-by-side horizontally with equal widths; they remain the same height

- **Functionality / Interactivity:** None in this current design — the "Get Started" buttons are static. No toggle between billing periods is shown.

- **Content:**
  - Heading: "Simple, transparent pricing"
  - Subtitle: "Choose the plan that works best for your productivity needs. Upgrade or downgrade at any time."
  - **Basic plan:** $9/month — Time tracking up to 5 projects, Basic productivity reports, Focus timer with notifications
  - **Pro plan:** $19/month — Unlimited project tracking, Advanced analytics dashboard, Team collaboration tools
  - Badge on Pro: "Most Popular"
  - CTA text on both: "Get Started"

- **Assets required:**
  | Asset | Type | Source Node | Destination Path |
  |---|---|---|---|
  | CheckIcon | SVG icon | `1:10460` / `1:10024` | `src/components/AboutUs/icons/CheckIcon.tsx` (already exists) |

- **Sub-components:** None (pricing card markup is duplicated within the section; a `PricingCard` sub-component could optionally be extracted by the developer)

- **Accessibility notes:** Use `<section>` as outer wrapper. The "Most Popular" badge on the Pro card should not rely on visual color alone — ensure the text label is always present in the DOM. Each "Get Started" button should have an accessible label distinguishing which plan it refers to (e.g., `aria-label="Get started with Basic plan"`). Cards should use `<article>` or a labeled `<div>` to group related plan information.

---

### Component: TeamSection

- **Path:** `src/components/AboutUs/TeamSection/TeamSection.tsx`
- **Type:** Server Component
- **Description:** A full-width section showcasing the eight-person team in a grid of profile cards.

- **What the user sees (visual description):**
  - White background across the full viewport width with generous vertical padding on both top and bottom
  - Content is horizontally centered in a container
  - A small purple semibold eyebrow label: "We're hiring!"
  - Below that, a large bold dark heading: "Meet our team"
  - A muted gray supporting paragraph below the heading: "Our philosophy is simple — hire a team of diverse, passionate people and foster a culture that empowers you to do you best work."
  - Two CTA buttons grouped horizontally below the paragraph:
    - "About us" — white background, dark border, dark text (secondary/outlined style)
    - "Open positions" — solid purple background, white text (primary/filled style)
  - Below the buttons, the team grid:
    - Each team member card has a very light gray background
    - Inside each card: circular avatar photo (with a unique soft color background behind it), member's full name in bold dark text, their role in purple text, a short one-to-two sentence biography in muted gray text, and three small social icon links (Twitter/X, LinkedIn, Dribbble) centered below the bio
    - The cards are compact and equal in height within each row
  - Eight team members total:
    1. Olivia Rhye — Founder & CEO
    2. Phoenix Baker — Engineering Manager
    3. Lana Steiner — Product Manager
    4. Demi Wilkinson — Frontend Developer
    5. Candice Wu — Backend Developer
    6. Natali Craig — Product Designer
    7. Drew Cano — UX Researcher
    8. Orlando Diggs — Customer Success

- **Responsive behavior:**
  - **Mobile:** All team member cards stack in a single column, one per row; the two CTA buttons stack vertically with "Open positions" on top and "About us" below (order reversed compared to desktop)
  - **Desktop:** Team member cards are arranged in a four-column grid resulting in two rows of four cards side by side; CTA buttons are displayed horizontally with "About us" first

- **Functionality / Interactivity:**
  - The three social icon links per team member are anchor (`<a>`) tags. In this design they are decorative/placeholder, but the markup should be `<a>` elements with `href` and `target="_blank" rel="noopener noreferrer"` for real implementations.
  - No toggles, accordions, or state — fully static

- **Content:**
  - Eyebrow: "We're hiring!"
  - Heading: "Meet our team"
  - Description: "Our philosophy is simple — hire a team of diverse, passionate people and foster a culture that empowers you to do you best work."
  - CTA buttons: "About us" (secondary), "Open positions" (primary)
  - 8 team member entries — see list above with their roles and bios from the Figma source

- **Assets required:**
  | Asset | Type | Source Node | Destination Path |
  |---|---|---|---|
  | avatar-olivia.jpg | Raster | `I1:9209;1458:240492` | `public/images/about-us/team/avatar-olivia.jpg` |
  | avatar-phoenix.jpg | Raster | `I1:9211;1458:240492` | `public/images/about-us/team/avatar-phoenix.jpg` |
  | avatar-lana.jpg | Raster | `I1:9213;1458:240492` | `public/images/about-us/team/avatar-lana.jpg` |
  | avatar-demi.jpg | Raster | `I1:9215;1458:240492` | `public/images/about-us/team/avatar-demi.jpg` |
  | avatar-candice.jpg | Raster | `I1:9218;1458:240492` | `public/images/about-us/team/avatar-candice.jpg` |
  | avatar-natali.jpg | Raster | `I1:9220;1458:240492` | `public/images/about-us/team/avatar-natali.jpg` |
  | avatar-drew.jpg | Raster | `I1:9222;1458:240492` | `public/images/about-us/team/avatar-drew.jpg` |
  | avatar-orlando.jpg | Raster | `I1:9224;1458:240492` | `public/images/about-us/team/avatar-orlando.jpg` |
  | TwitterIcon | SVG icon | `I1:9209;1458:240565` | `src/components/AboutUs/icons/TwitterIcon.tsx` (already exists) |
  | LinkedInIcon | SVG icon | `I1:9209;1458:240566` | `src/components/AboutUs/icons/LinkedInIcon.tsx` (already exists) |
  | DribbbleIcon | SVG icon | `I1:9209;1458:240567` | `src/components/AboutUs/icons/DribbbleIcon.tsx` (already exists) |

- **Sub-components:** The team member card markup may optionally be extracted into a `TeamMemberCard` sub-component within the `TeamSection/` folder for cleaner code.

- **Accessibility notes:**
  - Use `<section>` as outer wrapper
  - Heading should be `<h2>` (subordinate to the page `<h1>` in HeroSection)
  - Each team member card can use `<article>` with an `aria-label` of the member's name
  - Avatar images require descriptive `alt` text (e.g., `"Photo of Olivia Rhye"`)
  - Social icon links need `aria-label` values (e.g., `"Olivia Rhye on Twitter"`) since the icons carry no visible text
  - All circular avatar images should use `next/image` with explicit `width`/`height` and the `rounded` class

---

## Shared / Reusable Components

| Component | Status | Notes |
|---|---|---|
| `src/components/Common/Header/Header.tsx` | ❌ Not yet built | Must be implemented; used in the root layout or as a page wrapper |
| `src/components/Common/Footer/Footer.tsx` | ❌ Not yet built | Must be implemented; should be included in root layout |
| `src/components/AboutUs/icons/CheckIcon.tsx` | ❌ Not yet built | Used in PricingSection |
| `src/components/AboutUs/icons/TwitterIcon.tsx` | ❌ Not yet built | Used in TeamSection |
| `src/components/AboutUs/icons/LinkedInIcon.tsx` | ❌ Not yet built | Used in TeamSection |
| `src/components/AboutUs/icons/DribbbleIcon.tsx` | ❌ Not yet built | Used in TeamSection |

---

## Assets Manifest

| Asset Name | Type | Source Node ID | Destination Path |
|---|---|---|---|
| office.jpg | Raster image | `1:10436` | `public/images/about-us/office.jpg` |
| avatar-olivia.jpg | Raster image | `I1:9209;1458:240492` | `public/images/about-us/team/avatar-olivia.jpg` |
| avatar-phoenix.jpg | Raster image | `I1:9211;1458:240492` | `public/images/about-us/team/avatar-phoenix.jpg` |
| avatar-lana.jpg | Raster image | `I1:9213;1458:240492` | `public/images/about-us/team/avatar-lana.jpg` |
| avatar-demi.jpg | Raster image | `I1:9215;1458:240492` | `public/images/about-us/team/avatar-demi.jpg` |
| avatar-candice.jpg | Raster image | `I1:9218;1458:240492` | `public/images/about-us/team/avatar-candice.jpg` |
| avatar-natali.jpg | Raster image | `I1:9220;1458:240492` | `public/images/about-us/team/avatar-natali.jpg` |
| avatar-drew.jpg | Raster image | `I1:9222;1458:240492` | `public/images/about-us/team/avatar-drew.jpg` |
| avatar-orlando.jpg | Raster image | `I1:9224;1458:240492` | `public/images/about-us/team/avatar-orlando.jpg` |
| CheckIcon | SVG icon | `1:10460` | `src/components/AboutUs/icons/CheckIcon.tsx` |
| TwitterIcon | SVG icon | `I1:9209;1458:240565` | `src/components/AboutUs/icons/TwitterIcon.tsx` |
| LinkedInIcon | SVG icon | `I1:9209;1458:240566` | `src/components/AboutUs/icons/LinkedInIcon.tsx` |
| DribbbleIcon | SVG icon | `I1:9209;1458:240567` | `src/components/AboutUs/icons/DribbbleIcon.tsx` |

> **Note on image assets:** The Figma MCP has already exposed temporary URLs for all avatar and office images. The developer should download these assets and place them in the `public/images/about-us/` directory before implementing the components. The URLs expire after 7 days.

---

## Implementation Notes

1. **Page file:** `src/app/about-us/page.tsx` needs to be created. It should export `metadata` with an appropriate `title` and `description`, and render `<main>` containing the four section components.

2. **All section components need to be built from scratch:** `HeroSection`, `MetricsSection`, `PricingSection`, and `TeamSection` — both `.tsx` and `.module.scss` — must be implemented. Any existing files in those folders are scaffolding only and should be replaced with proper implementations matching the Figma designs.

3. **Header and Footer need to be built:** `src/components/Common/Header/Header.tsx` and `src/components/Common/Footer/Footer.tsx` are not yet implemented. The Header must be built before the page can be completed, as it is rendered in the root layout (`src/app/layout.tsx`).

4. **Button order on mobile (TeamSection):** On mobile, "Open positions" (primary) is the first button and "About us" (secondary) is the second. This is the reverse of desktop. Use CSS `order` or conditional rendering to achieve this, or use `flex-direction: column-reverse` depending on the approach the developer chooses.

5. **Metrics section mobile-only paragraph:** The supporting paragraph ("Everything you need to build modern UI...") only appears on the mobile design, not on desktop. It should be hidden on desktop using responsive CSS (`display: none` at laptop breakpoint).

6. **No third-party libraries needed** for this page. All interactivity is absent and no sliders/carousels are required.

7. **Pricing section drop shadow:** The section itself has a visible box shadow, distinguishing it from the plain white sections above and below. Apply `box-shadow` to the `<section>` element, not the container.

8. **Avatar background colors:** Each avatar has a unique soft color background behind the photo. These can be applied as `background-color` on the image wrapper element. The specific color per person is defined in the Figma design tokens and can be extracted from the design context when the developer inspects individual nodes.

9. **Font:** The design uses "Inter" throughout. Ensure `next/font/google` loads Inter in `src/app/layout.tsx` and injects the CSS variable. All SCSS modules should reference `var(--font-inter)` or the appropriate font variable.
