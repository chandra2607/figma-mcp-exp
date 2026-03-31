# Blog — Component Architecture Plan

## Page Overview

- **Page slug:** `/blog`
- **Mobile Figma:** https://www.figma.com/design/8fcikepAEGGdv2MD4VpO3Q/Experimental-Untitled-UI?node-id=102-10095&m=dev
- **Desktop Figma:** https://www.figma.com/design/8fcikepAEGGdv2MD4VpO3Q/Experimental-Untitled-UI?node-id=102-9177&m=dev
- **Description:** A public-facing blog landing page that introduces the blog, captures newsletter subscriptions, highlights recent posts, lists additional articles, and closes with a mobile app promotion plus the shared site footer.

---

## Component Hierarchy

### Page Layout

```text
src/app/blog/page.tsx
├── Header (Common, already rendered by root layout)
├── BlogHeroSection
├── RecentPostsSection
│   └── BlogPostCard (reused with featured + compact variants)
├── AllPostsSection
│   ├── BlogPostCard (reused with grid/list variants)
│   ├── CategoryBadge
│   └── PaginationNav (inline or local sub-component)
├── BlogCTASection
│   └── NotificationStack (desktop-only visual sub-component)
└── Footer (Common)
```

The `/blog` route should render a long-form editorial page inside a `<main>` element. The shared header is already injected by the root layout. The page itself should compose the hero, recent posts, all posts, the promotional CTA, and then the shared footer.

---

### Component: BlogHeroSection
- **Path:** `src/components/Blog/BlogHeroSection/BlogHeroSection.tsx`
- **Type:** Server Component
- **Description:** The opening introduction block for the blog page, combining an eyebrow label, page heading, short supporting copy, and a newsletter signup form.

- **What the user sees (visual description — NO CSS values):**
  - Clean white introductory section directly below the shared header
  - Small purple eyebrow label reading like a section tag above the main title
  - Large centered heading announcing the blog content
  - Short muted supporting paragraph centered beneath the heading
  - Email capture form with a single input and a purple subscribe button
  - Small privacy-policy helper text below the input
  - Minimal, spacious composition intended to feel editorial and calm

- **Responsive behavior (human-readable):**
  - **Mobile:** All content is stacked in a narrow centered column. The input appears above the subscribe button, and both controls span the available width for easier tapping.
  - **Desktop:** The heading area becomes wider and more prominent. The email input and subscribe button sit side by side in a compact centered row.
  - **Notable changes:** The core content stays centered on both viewports, but the form changes from a vertical stack on mobile to a horizontal arrangement on desktop.

- **Functionality / Interactivity:**
  - Newsletter form accepts an email address and submits to a future subscription endpoint or server action
  - Privacy-policy text should link to the site privacy page
  - No local UI state is required for the initial implementation if standard form submission is used

- **Content:**
  - Eyebrow: “Our blog”
  - Heading: “Stories and interviews”
  - Supporting text: “Subscribe to learn about new product features, the latest in technology, solutions, and updates.”
  - Input placeholder: “Enter your email”
  - Button label: “Subscribe”
  - Helper copy: “We care about your data in our privacy policy”

- **Assets required:** None unique to this section

- **Sub-components:**
  - Optional local `NewsletterForm`

- **Accessibility notes:**
  - Use `<section>` as the outer wrapper
  - The main page heading should be `<h1>`
  - The email control should use a proper `<label>` or equivalent accessible name
  - The privacy-policy link must be keyboard accessible and descriptive
  - If validation is added later, error messaging must be announced to assistive technology

---

### Component: RecentPostsSection
- **Path:** `src/components/Blog/RecentPostsSection/RecentPostsSection.tsx`
- **Type:** Server Component
- **Description:** A featured editorial section highlighting the three newest or most important blog posts near the top of the page.

- **What the user sees (visual description — NO CSS values):**
  - White content band with a straightforward section heading
  - A more prominent featured article card with a large thumbnail, author/date line, bold title, short summary, category badges, and a small arrow affordance
  - Two secondary article cards using the same content pattern but a more compact layout
  - Imagery is modern and work-focused, matching the editorial tone of the site
  - Category badges use soft tinted backgrounds to visually separate topics

- **Responsive behavior (human-readable):**
  - **Mobile:** All three posts stack vertically as equally prominent cards. Each card shows the image first, followed by the post metadata and badges.
  - **Desktop:** The section becomes asymmetric. One large featured card sits on the left, while the other two posts stack in a narrower column on the right.
  - **Notable changes:** Card hierarchy is much stronger on desktop, where the first post becomes visually dominant.

- **Functionality / Interactivity:**
  - Each card should be fully clickable to the article detail page
  - Category badges can remain decorative for now or optionally link to filtered topic pages later
  - No local state required

- **Content:**
  - Section heading: “Recent blog posts”
  - Post 1: Olivia Rhye • 20 Jan 2022 — “UX review presentations”
  - Post 2: Phoenix Baker • 19 Jan 2022 — “Migrating to Linear 101”
  - Post 3: Lana Steiner • 18 Jan 2022 — “Building your API Stack”

- **Assets required:**
  | Asset | Type | Source Node | Destination Path |
  |---|---|---|---|
  | recent-ux-review.jpg | Raster image | `I102:9185;1390:483` | `public/images/blog/recent/recent-ux-review.jpg` |
  | recent-linear.jpg | Raster image | `I102:9187;1390:1932` | `public/images/blog/recent/recent-linear.jpg` |
  | recent-api-stack.jpg | Raster image | `I102:9188;1390:1932` | `public/images/blog/recent/recent-api-stack.jpg` |
  | ArrowUpRightIcon | SVG icon | `102:8319` | `src/components/Blog/icons/ArrowUpRightIcon.tsx` |

- **Sub-components:**
  - `BlogPostCard`
  - `CategoryBadge`

- **Accessibility notes:**
  - Use `<section>` with a clear `<h2>`
  - Render the list of posts using semantic list markup or grouped articles
  - Each card should use `<article>`
  - Thumbnail images need descriptive alt text based on post content
  - If the arrow icon is decorative, hide it from assistive technology

---

### Component: BlogPostCard
- **Path:** `src/components/Blog/BlogPostCard/BlogPostCard.tsx`
- **Type:** Server Component
- **Description:** A reusable article card component used by both the recent-posts and all-posts sections. It should support multiple visual variants while keeping content and semantics consistent.

- **What the user sees (visual description — NO CSS values):**
  - Editorial card with a thumbnail image, author/date metadata, bold title, short excerpt, and category badges
  - Some variants include a diagonal arrow icon near the title to indicate click-through
  - The featured version feels larger and more spacious, while the compact version feels denser and better suited to side columns
  - Grid cards maintain a balanced, repeatable structure for scanning several posts at once

- **Responsive behavior (human-readable):**
  - **Mobile:** Cards generally stack as vertical blocks with image on top and text below.
  - **Desktop:** Cards can switch between featured, compact horizontal, and evenly sized grid layouts depending on the section.
  - **Notable changes:** The same component should adapt to different presentation styles rather than requiring entirely separate markup for each post type.

- **Functionality / Interactivity:**
  - Entire card or title area should link to the article detail page
  - Accepts content props for author, date, title, excerpt, image, categories, and variant
  - No local state required

- **Content:**
  - Driven by a structured blog post data object
  - Used for recent posts and all blog posts

- **Assets required:** No unique assets beyond passed-in post images and the shared arrow icon

- **Sub-components:**
  - `CategoryBadge`

- **Accessibility notes:**
  - Use `<article>` as the root element
  - Ensure the clickable area has an accessible name that includes the article title
  - Preserve readable heading hierarchy when used under section headings

---

### Component: CategoryBadge
- **Path:** `src/components/Blog/CategoryBadge/CategoryBadge.tsx`
- **Type:** Server Component
- **Description:** A small reusable label component for displaying post topics in a pill-like style.

- **What the user sees (visual description — NO CSS values):**
  - Compact rounded label with a soft background tint and matching text color
  - Used in small groups beneath each article summary
  - Visually lightweight so badges support scanning without overwhelming the title

- **Responsive behavior (human-readable):**
  - **Mobile:** Badge groups wrap naturally onto multiple lines when needed.
  - **Desktop:** Badges usually fit in a single row but should still wrap cleanly for long topic names.
  - **Notable changes:** No major structural change beyond line wrapping.

- **Functionality / Interactivity:**
  - Can render as static text initially
  - May later be upgraded to topic links without changing the visual structure

- **Content:**
  - Topics shown in the design include Design, Research, Presentation, Leadership, Management, Product, Frameworks, Software Development, Tools, SaaS, Podcasts, and Customer Success

- **Assets required:** None

- **Sub-components:** None

- **Accessibility notes:**
  - If static, plain text markup is sufficient
  - If interactive later, ensure each badge has a clear accessible label for the topic filter or destination

---

### Component: AllPostsSection
- **Path:** `src/components/Blog/AllPostsSection/AllPostsSection.tsx`
- **Type:** Server Component
- **Description:** The main article archive area showing a broader set of blog posts plus pagination controls.

- **What the user sees (visual description — NO CSS values):**
  - White section with a clear heading introducing the archive list
  - Repeating article cards laid out in an orderly editorial grid
  - Balanced image thumbnails across the grid with consistent title, excerpt, and badge placement
  - Pagination row beneath the articles with previous/next actions and numbered pages
  - The active page number is visually highlighted while the rest are quieter

- **Responsive behavior (human-readable):**
  - **Mobile:** Posts stack in a single vertical list. Pagination is simplified to previous/next controls with a compact page indicator.
  - **Desktop:** Posts display in a three-column grid across two rows for the first page. Pagination expands to include explicit page numbers between previous and next.
  - **Notable changes:** Desktop reveals more posts at once and uses a denser archive layout, while mobile keeps the reading flow linear and simpler.

- **Functionality / Interactivity:**
  - Cards link to article pages
  - Pagination should work as route-based navigation or query-parameter navigation
  - Current design represents the first page in an archive flow
  - No client state required if pagination is server-driven

- **Content:**
  - Section heading: “All blog posts”
  - Visible posts in the design:
    - Alec Whitten • 17 Jan 2022 — “Bill Walsh leadership lessons”
    - Demi Wilkinson • 16 Jan 2022 — “PM mental models”
    - Candice Wu • 15 Jan 2022 — “What is Wireframing?”
    - Natali Craig • 14 Jan 2022 — “How collaboration makes us better designers”
    - Drew Cano • 13 Jan 2022 — “Our top 10 Javascript frameworks to use”
    - Orlando Diggs • 12 Jan 2022 — “Podcast: Creating a better CX Community”

- **Assets required:**
  | Asset | Type | Source Node | Destination Path |
  |---|---|---|---|
  | bill-walsh-leadership.jpg | Raster image | `I102:9195;1390:483` | `public/images/blog/all/bill-walsh-leadership.jpg` |
  | pm-mental-models.jpg | Raster image | `I102:9196;1390:483` | `public/images/blog/all/pm-mental-models.jpg` |
  | what-is-wireframing.jpg | Raster image | `I102:9197;1390:483` | `public/images/blog/all/what-is-wireframing.jpg` |
  | collaboration-designers.jpg | Raster image | `I102:9199;1390:483` | `public/images/blog/all/collaboration-designers.jpg` |
  | top-javascript-frameworks.jpg | Raster image | `I102:9200;1390:483` | `public/images/blog/all/top-javascript-frameworks.jpg` |
  | cx-community-podcast.jpg | Raster image | `I102:9201;1390:483` | `public/images/blog/all/cx-community-podcast.jpg` |
  | PaginationArrowLeftIcon | SVG icon | `I102:8987;1042:35521;1054:6982` | `src/components/Blog/icons/PaginationArrowLeftIcon.tsx` |
  | PaginationArrowRightIcon | SVG icon | `I102:8996;1042:35513;1054:7007` | `src/components/Blog/icons/PaginationArrowRightIcon.tsx` |

- **Sub-components:**
  - `BlogPostCard`
  - `CategoryBadge`
  - Optional local `PaginationNav`

- **Accessibility notes:**
  - Use `<section>` with a clear `<h2>`
  - Article list should use semantic grouping
  - Pagination should use a `<nav aria-label="Pagination">`
  - The active page should be announced clearly to screen readers
  - Previous and next controls should remain keyboard accessible and descriptive

---

### Component: BlogCTASection
- **Path:** `src/components/Blog/BlogCTASection/BlogCTASection.tsx`
- **Type:** Server Component
- **Description:** A promotional closing section encouraging app adoption, combining marketing copy, app store badges, a phone mockup, and a floating notification stack.

- **What the user sees (visual description — NO CSS values):**
  - A clean promotional section separating the article archive from the footer
  - Strong heading focused on growth performance tracking
  - Short supporting line beneath the heading
  - Two app marketplace badges shown as download actions
  - Large phone mockup illustrating the product interface
  - On desktop, a floating stack of translucent notification cards sits beside the phone, making the section feel lively and product-focused
  - On mobile, the phone mockup remains prominent but the composition becomes simpler and more vertical

- **Responsive behavior (human-readable):**
  - **Mobile:** The copy and marketplace badges appear first, followed by a centered phone mockup below. The floating notification stack is not shown.
  - **Desktop:** The section becomes a two-column layout with marketing copy on the left and the phone mockup on the right. The notification stack appears beside the device as an additional visual flourish.
  - **Notable changes:** Desktop adds layered decorative product details, while mobile strips the layout down to the essentials.

- **Functionality / Interactivity:**
  - App store badges link to their respective marketplace destinations
  - Notification stack is decorative in the current design and does not require interaction
  - No local state required

- **Content:**
  - Heading: “Growth performance tracking made easy”
  - Supporting text: “Start your 30-day free trial today.”
  - Actions: App Store badge and Google Play badge
  - Desktop-only notification messages reference Olivia Rhye, Candice Wu, Phoenix Baker, and Lana Steiner Baker

- **Assets required:**
  | Asset | Type | Source Node | Destination Path |
  |---|---|---|---|
  | iphone-mockup-screen.png | Raster image | `102:9213` | `public/images/blog/cta/iphone-mockup-screen.png` |
  | notification-avatar-olivia.jpg | Raster image | `102:9218` | `public/images/blog/cta/notification-avatar-olivia.jpg` |
  | notification-avatar-candice.jpg | Raster image | `102:9225` | `public/images/blog/cta/notification-avatar-candice.jpg` |
  | notification-avatar-phoenix.jpg | Raster image | `102:9231` | `public/images/blog/cta/notification-avatar-phoenix.jpg` |
  | notification-avatar-lana.jpg | Raster image | `102:9237` | `public/images/blog/cta/notification-avatar-lana.jpg` |
  | app-store-badge | SVG illustration | `102:9210` | `public/images/common/app-store-badge.svg` |
  | google-play-badge | SVG illustration | `102:9211` | `public/images/common/google-play-badge.svg` |

- **Sub-components:**
  - Optional local `NotificationStack`
  - Optional local `MarketplaceBadge`

- **Accessibility notes:**
  - Use `<section>` with a clear heading
  - Marketplace badge links need descriptive accessible names
  - The phone mockup image needs alt text only if it communicates information not already present in nearby copy; otherwise keep it decorative
  - Decorative notification cards should be hidden from assistive technology if they do not provide essential information

---

### Component: Footer
- **Path:** `src/components/Common/Footer/Footer.tsx`
- **Type:** Server Component
- **Description:** Shared footer reused from the broader marketing site, containing grouped navigation links, a closing call to action, branding, and copyright text.

- **What the user sees (visual description — NO CSS values):**
  - Large dark brand-colored footer with a centered call-to-action at the top
  - Prominent button beneath the footer heading
  - Multi-column navigation link groups below
  - Brand mark and copyright row at the bottom
  - Dense but neatly structured information architecture

- **Responsive behavior (human-readable):**
  - **Mobile:** Footer content becomes a multi-row stacked layout with link groups arranged in a more compact grid-like format.
  - **Desktop:** Footer expands into wide multi-column navigation with a horizontal brand-and-copyright bottom row.
  - **Notable changes:** Desktop emphasizes breadth, while mobile emphasizes vertical readability.

- **Functionality / Interactivity:**
  - Standard navigation links only
  - Footer CTA button routes to signup or getting-started flow

- **Content:**
  - Footer heading: “Let’s get started on something great”
  - Supporting text about startups already growing with Untitled
  - Footer link groups as shown in the shared design

- **Assets required:**
  - Shared brand logo assets already used elsewhere in the project

- **Sub-components:**
  - `FooterLinkColumn`
  - Optional `FooterBottomBar`

- **Accessibility notes:**
  - Use `<footer>` as the root element
  - Group link columns with headings
  - Ensure all links have meaningful text labels

---

## Shared / Reusable Components

| Component | Status | Notes |
|---|---|---|
| `src/components/Common/Header/Header.tsx` | Existing | Already rendered by the root layout; the blog page should not render a second header |
| `src/components/Common/Footer/Footer.tsx` | Reuse | The blog page should end with the shared footer component |
| `src/components/Common/BrandLogo/BrandLogo.tsx` | Reuse | Use for shared brand mark and footer branding where appropriate |
| `src/components/Common/icons/UIIcons.tsx` | Reuse if suitable | Can provide shared icon shapes if the needed arrows already exist; otherwise keep blog-specific icons in `src/components/Blog/icons/` |
| `src/components/Blog/BlogPostCard/BlogPostCard.tsx` | New | Central reusable article card for all post lists |
| `src/components/Blog/CategoryBadge/CategoryBadge.tsx` | New | Shared badge component used across every post card |

---

## Assets Manifest

| Asset Name | Type | Source Node | Destination Path |
|---|---|---|---|
| recent-ux-review.jpg | Raster | `I102:9185;1390:483` | `public/images/blog/recent/recent-ux-review.jpg` |
| recent-linear.jpg | Raster | `I102:9187;1390:1932` | `public/images/blog/recent/recent-linear.jpg` |
| recent-api-stack.jpg | Raster | `I102:9188;1390:1932` | `public/images/blog/recent/recent-api-stack.jpg` |
| bill-walsh-leadership.jpg | Raster | `I102:9195;1390:483` | `public/images/blog/all/bill-walsh-leadership.jpg` |
| pm-mental-models.jpg | Raster | `I102:9196;1390:483` | `public/images/blog/all/pm-mental-models.jpg` |
| what-is-wireframing.jpg | Raster | `I102:9197;1390:483` | `public/images/blog/all/what-is-wireframing.jpg` |
| collaboration-designers.jpg | Raster | `I102:9199;1390:483` | `public/images/blog/all/collaboration-designers.jpg` |
| top-javascript-frameworks.jpg | Raster | `I102:9200;1390:483` | `public/images/blog/all/top-javascript-frameworks.jpg` |
| cx-community-podcast.jpg | Raster | `I102:9201;1390:483` | `public/images/blog/all/cx-community-podcast.jpg` |
| iphone-mockup-screen.png | Raster | `102:9213` | `public/images/blog/cta/iphone-mockup-screen.png` |
| notification-avatar-olivia.jpg | Raster | `102:9218` | `public/images/blog/cta/notification-avatar-olivia.jpg` |
| notification-avatar-candice.jpg | Raster | `102:9225` | `public/images/blog/cta/notification-avatar-candice.jpg` |
| notification-avatar-phoenix.jpg | Raster | `102:9231` | `public/images/blog/cta/notification-avatar-phoenix.jpg` |
| notification-avatar-lana.jpg | Raster | `102:9237` | `public/images/blog/cta/notification-avatar-lana.jpg` |
| app-store-badge | SVG illustration | `102:9210` | `public/images/common/app-store-badge.svg` |
| google-play-badge | SVG illustration | `102:9211` | `public/images/common/google-play-badge.svg` |
| ArrowUpRightIcon | SVG icon | `102:8319` | `src/components/Blog/icons/ArrowUpRightIcon.tsx` |
| PaginationArrowLeftIcon | SVG icon | `I102:8987;1042:35521;1054:6982` | `src/components/Blog/icons/PaginationArrowLeftIcon.tsx` |
| PaginationArrowRightIcon | SVG icon | `I102:8996;1042:35513;1054:7007` | `src/components/Blog/icons/PaginationArrowRightIcon.tsx` |

---

## Implementation Notes

- `src/app/blog/page.tsx` needs to be created and should export page-specific metadata plus the composed blog sections.
- The folders under `src/components/Blog/` already exist but are currently empty scaffolds; each planned component should be implemented into its matching folder.
- Keep the blog content data-driven where possible so `BlogPostCard` can power both the recent-posts layout and the archive layout without duplicating logic.
- The mobile design shows a reduced archive slice and simplified pagination, while the desktop design shows a fuller first page. This suggests the section should be built around one shared pagination model with viewport-specific presentation.
- The CTA notification stack appears only on desktop. Treat it as decorative support content unless product requirements say otherwise.
- The footer is part of the page composition, not the root layout, so `/blog` should render `Footer` explicitly just like the homepage.
- Reuse shared brand assets and any shared marketplace badge assets if they are already added elsewhere in the project.
