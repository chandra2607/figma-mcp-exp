---
applyTo: "**"
---
# Next.js Project — Coding Standards, Rules & Patterns

**Framework:** Next.js 16 (App Router)
**UI Library:** React 19.2
**Styling:** SCSS Modules (mobile-first)
**Language:** TypeScript (strict mode)

---

## Project Overview

Modern multi-page website built with Next.js 16 App Router's server-first architecture, React Server Components by default, CSS Modules for styling, and TypeScript strict mode. All pages follow mobile-first CSS methodology with consistent component structure conventions.

**Next.js 16 key changes to know:**

- **Turbopack** is the default bundler — no config needed; opt out with `--webpack`
- **Cache Components** — `"use cache"` directive replaces implicit caching and the old `experimental.ppr` / `experimental.dynamicIO` flags
- **`proxy.ts`** replaces `middleware.ts` (deprecated in v16)
- **Async dynamic APIs** — `params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` are all `Promise`s and **must be `await`ed**
- **React Compiler** stable and opt-in (`reactCompiler: true`)
- **React 19.2** — View Transitions, `useEffectEvent`, `<Activity />`
- **Node.js 20.9+** required (Node 18 dropped)
- **Parallel routes** require explicit `default.tsx` files or builds fail
- **`next lint`** no longer runs during build — lint separately

---

## Tech Stack & Configuration

### Core Dependencies

- **Next.js 16** — App Router, server-first, React Server Components, Turbopack default bundler
- **React 19.2** — Server Components by default; View Transitions, `useEffectEvent`, `<Activity />`
- **SASS (sass-loader v16)** — Modern Sass API, CSS Modules with modern `@use` syntax
- **TypeScript 5.1+** — Strict mode enabled (minimum TypeScript 5.1)
- **next/font** — Zero-layout-shift font loading (Google Fonts or local)
- **next/image** — Built-in image optimization
- **React Compiler (stable, opt-in)** — Automatic memoization via `babel-plugin-react-compiler`

### Runtime Requirements

| Requirement | Minimum |
|---|---|
| Node.js | 20.9.0 (LTS) — Node 18 no longer supported |
| TypeScript | 5.1.0 |
| Browsers | Chrome 111+, Edge 111+, Firefox 111+, Safari 16.4+ |

### Key Configuration Files

**next.config.ts:**

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cache Components — replaces experimental.ppr and experimental.dynamicIO from v15
  // All rendering is dynamic by default; use "use cache" to opt into caching
  cacheComponents: true,

  // React Compiler — stable in v16, off by default (increases compile time via Babel)
  // reactCompiler: true,

  // Turbopack is the default bundler — no config needed
  // Opt out: next dev --webpack  /  next build --webpack

  // Turbopack filesystem caching between restarts (beta)
  // experimental: {
  //   turbopackFileSystemCacheForDev: true,
  // },

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [480, 768, 1200, 1920],
    // v16 default changes:
    //   minimumCacheTTL: 14400 (was 60s)
    //   qualities: [75]         (was full range)
    //   dangerouslyAllowLocalIP: false (new security default)
    //   maximumRedirects: 3     (was unlimited)
  },
};

export default nextConfig;
```

> **Removed in v16:** `experimental.ppr`, `experimental.dynamicIO`, AMP support, `serverRuntimeConfig`, `publicRuntimeConfig`, `devIndicators.appIsrStatus`. `experimental.turbopack` moved to top-level `turbopack {}`. Use env variables instead of runtime config.

**tsconfig.json:**

```json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Key rules:**
- Always use the `@/` path alias — never use relative `../../` chains longer than one level
- Strict mode must stay enabled — do not disable it

---

## Project Structure Example

```
my-nextjs-app/
├── public/
│   └── assets/
│       └── images/
│           ├── homepage/
│           ├── about-us/
│           └── common/
├── src/
│   ├── _styles/
│   │   ├── _variables.scss          # Breakpoints & CSS custom properties
│   │   └── globals.scss             # Reset, fonts, container utilities
│   ├── app/
│   │   ├── layout.tsx               # Root layout (html, body, Header, Footer)
│   │   ├── page.tsx                 # Homepage
│   │   ├── about-us/
│   │   │   └── page.tsx
│   │   ├── contact-us/
│   │   │   └── page.tsx
│   │   ├── error.tsx                # Error boundary ('use client' required)
│   │   ├── not-found.tsx            # Custom 404
│   │   └── globals.css              # Only if not using _styles/globals.scss
│   ├── proxy.ts                     # Request interception — replaces middleware.ts (v16)
│   ├── components/
│   │   ├── Common/                  # Shared across pages
│   │   │   ├── Header/
│   │   │   │   ├── Header.tsx
│   │   │   │   └── Header.module.scss
│   │   │   ├── Footer/
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Footer.module.scss
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   └── Button.module.scss
│   │   │   └── Icons/
│   │   │       └── ArrowIcon.tsx
│   │   ├── Homepage/                # Page-specific components
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx
│   │   │   │   └── Hero.module.scss
│   │   │   └── SectionOne/
│   │   │       ├── SectionOne.tsx
│   │   │       └── SectionOne.module.scss
│   │   └── AboutUs/
│   │       ├── AboutHero/
│   │       │   ├── AboutHero.tsx
│   │       │   └── AboutHero.module.scss
│   │       └── AboutContent/
│   │           ├── AboutContent.tsx
│   │           └── AboutContent.module.scss
│   ├── lib/
│   │   ├── constants.ts             # App-wide constants
│   │   └── utils.ts                 # Pure utility functions
│   ├── hooks/
│   │   └── useMediaQuery.ts         # Custom hooks (client-side only)
│   └── types/
│       └── index.ts                 # Shared TypeScript types/interfaces
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Style Variables & Global Styles

### _styles/_variables.scss

```scss
// Breakpoints
$breakpoint-tablet: 768px;
$breakpoint-laptop: 1200px;
$breakpoint-huge: 1536px;
```

### _styles/globals.scss

- Modern CSS reset (box-sizing, margins, media elements)
- Font variables injected via `next/font` on the `<html>` element
- `.container` utility: `width: 100%`, `padding: 0 15px`, `max-width: 1160px` at laptop
- `.heroContainer` utility: full-bleed on mobile/tablet, capped on huge screens

```scss
@use './_variables' as *;

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}

.container {
  width: 100%;
  padding: 0 15px;

  @media (width >= $breakpoint-laptop) {
    max-width: 1160px;
    margin: 0 auto;
  }
}

.heroContainer {
  width: 100%;

  @media (width >= $breakpoint-huge) {
    max-width: 1536px;
    margin: 0 auto;
  }
}
```

### Importing globals in App Router

Import `globals.scss` **only** in `src/app/layout.tsx`:

```tsx
import '@/_styles/globals.scss';
```

Never import globals in individual components — they cascade automatically after being imported in the root layout.

---

## Key Conventions

### 1. Component File Structure (CRITICAL)

Every component lives in its own folder with co-located styles:

```
ComponentName/
├── ComponentName.tsx          # Server Component by default
└── ComponentName.module.scss  # CSS Modules (mobile-first)
```

Components are grouped by page under `src/components/`:

```
src/components/
├── Common/          # Shared (Header, Footer, Button, etc.)
├── Homepage/        # Homepage-specific
├── AboutUs/         # About page-specific
├── ContactUs/       # Contact page-specific
└── ...              # One folder per page
```

### 2. Component Naming

- **Use:** `ComponentName.tsx`
- **Avoid:** `index.tsx` as the main component file

**Imports (always use the `@/` alias):**

```tsx
import Header from '@/components/Common/Header/Header';
import SectionWidget from './SectionWidget';
```

### 3. Server Components vs Client Components (CRITICAL)

**Default to Server Components** for all static/data-fetching components. Only add `'use client'` when browser APIs or interactivity are required.

**Use Server Component (no directive) when:**

- Rendering static content (headings, text, images, grids)
- Fetching data directly with `async/await`
- No `useState`, `useEffect`, event handlers, or browser APIs needed
- Accessing `cookies()`, `headers()`, `searchParams` on the server — **must `await` all of these in v16**

**Use Client Component (`'use client'`) when:**

- User interaction is needed (click handlers, form inputs, drag, swipe)
- State management (`useState`, `useReducer`, `useContext`) is required
- Browser-only APIs (`window`, `document`, `localStorage`)
- Third-party client-side libraries (carousels, date pickers, etc.)
- Custom hooks that use the above

**Isolate interactivity** into the smallest possible Client Component. Keep the Server Component wrapper for structure/layout and data fetching:

```tsx
// Section.tsx — Server Component (no directive needed)
import InteractiveWidget from './InteractiveWidget';
import styles from './Section.module.scss';

export default async function Section() {
  const data = await fetchData(); // only possible in Server Components
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{data.title}</h2>
        <InteractiveWidget items={data.items} /> {/* Client Component */}
      </div>
    </section>
  );
}
```

```tsx
// InteractiveWidget.tsx — Client Component
'use client';

import { useState } from 'react';
import styles from './InteractiveWidget.module.scss';

interface Props {
  items: string[];
}

export default function InteractiveWidget({ items }: Props) {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.widget}>
      {/* interaction here */}
    </div>
  );
}
```

**Decision guide:**

| Component type | Use |
|---|---|
| Static section (text, image, grid) | Server Component |
| Carousel / slider | Client Component |
| Form with validation | Client Component |
| Accordion / tabs | Client Component |
| Calculator / live input | Client Component |

### 4. Mobile-First CSS (CRITICAL)

All styles MUST follow mobile-first methodology:

```scss
@use '@/_styles/variables' as *;
// or for nested components:
@use '../../../_styles/variables' as *;

.section {
  // Base styles = mobile & tablet (no media query)
  padding: 16px;
  font-size: 16px;

  @media (width >= $breakpoint-laptop) {
    // Desktop overrides (1200px+)
    padding: 48px;
    font-size: 24px;
  }

  @media (width >= $breakpoint-huge) {
    // Large screen overrides (1536px+) — use rarely
    font-size: 28px;
  }
}
```

**Rules:**

- Base styles = mobile & tablet (no media query needed)
- Use `@media (width >= $breakpoint-laptop)` for desktop (1200px+)
- Use `@media (width >= $breakpoint-huge)` for very large screens (1536px+) — rare
- Use modern `(width >= ...)` syntax — **not** `min-width:`
- **DO NOT** write desktop-first (max-width) styles
- No separate tablet breakpoint — tablet shares mobile styles

### 5. SCSS Best Practices

```scss
// CORRECT
@use '../../../_styles/variables' as *;
@use 'sass:color';
color: color.scale(#2e3192, $lightness: 20%);

// WRONG
@import './variables';
color: lighten(#2e3192, 20%);
```

- **Use:** `@use` — never `@import`
- **Use:** `color.scale()` from `sass:color` — never deprecated `lighten()`/`darken()`
- Keep selectors shallow — avoid nesting more than 3 levels deep
- Use CSS custom properties for values shared with JS

### 6. Section Background & Container Pattern (CRITICAL)

When a section has a background color/image, the background MUST span full viewport width while inner content uses `.container`:

```tsx
import styles from './Section.module.scss';

export default function Section() {
  return (
    <section className={styles.section}>
      <div className="container">
        {/* content constrained to max-width */}
      </div>
    </section>
  );
}
```

```scss
.section {
  background-color: #fff6ea; // full-width background
  padding: 60px 0;           // vertical padding ONLY
}
```

**Rules:**

- Apply `background-color` / `background-image` on the outer `<section>` element
- Section padding is vertical only (`padding: 60px 0`) — horizontal padding comes from `.container`
- **DO NOT** apply background colors on `.container`
- **DO NOT** add horizontal padding directly to sections

### 7. TypeScript Patterns

**Component props:**

```tsx
interface Props {
  title: string;
  description?: string;
  variant?: 'primary' | 'secondary';
}

export default function Component({ title, description, variant = 'primary' }: Props) {
  // ...
}
```

**Async Server Component (data fetching):**

```tsx
interface Post {
  id: number;
  title: string;
}

export default async function BlogList() {
  const posts: Post[] = await fetch('/api/posts').then(r => r.json());
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

**Avoid `any`** — always type props, API responses, and state explicitly.

### 8. App Router Routing Conventions

| File | Purpose |
|---|---|
| `app/layout.tsx` | Root layout — `<html>`, `<body>`, Header, Footer |
| `app/page.tsx` | Homepage (`/`) |
| `app/about-us/page.tsx` | About page (`/about-us`) |
| `app/about-us/layout.tsx` | Optional nested layout for a section |
| `app/loading.tsx` | Streaming loading UI (Suspense fallback) |
| `app/error.tsx` | Error boundary (`'use client'` required) |
| `app/not-found.tsx` | Custom 404 page |
| `app/api/route.ts` | API Route Handler |
| `proxy.ts` | Request interception — replaces deprecated `middleware.ts` (v16) |

**Dynamic routes:**

```
app/blog/[slug]/page.tsx          → /blog/my-post
app/shop/[...slug]/page.tsx       → /shop/a/b/c
app/[lang]/page.tsx               → /en, /fr
```

**generateStaticParams for static dynamic routes:**

```tsx
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ slug: post.slug }));
}
```

**Async params / searchParams — BREAKING CHANGE in v16:**

`params` and `searchParams` are now `Promise`s and **must be awaited**:

```tsx
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { slug } = await params;
  const { q } = await searchParams;
  // ...
}
```

Run the automated codemod to migrate existing pages:

```bash
npx @next/codemod@canary upgrade latest
```

**Parallel routes — BREAKING CHANGE in v16:**

All parallel route slots **must** have an explicit `default.tsx`. Builds fail without them:

```tsx
// app/@modal/default.tsx — required in every slot
export default function Default() {
  return null;
}
```

### 9. proxy.ts — Request Interception (replaces middleware.ts)

`middleware.ts` is **deprecated in v16**. Rename to `proxy.ts` and the exported function to `proxy`. Runs on Node.js runtime.

```ts
// proxy.ts (replaces middleware.ts)
import { NextRequest, NextResponse } from 'next/server';

export default function proxy(request: NextRequest) {
  const token = request.cookies.get('token');
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/account/:path*'],
};
```

> `middleware.ts` still works for Edge runtime use cases but will be removed in a future version.

### 10. Cache Components & `"use cache"` Directive (v16)

Enable in `next.config.ts`:

```ts
const nextConfig = { cacheComponents: true };
```

With `cacheComponents: true`, **all rendering is dynamic by default**. Opt into caching with the `"use cache"` directive at the page, component, or function level:

```tsx
// Cache an entire page
"use cache";
export default async function Page() {
  const data = await getData();
  return <main>{/* ... */}</main>;
}
```

```tsx
// Cache a component
async function StaticSidebar() {
  "use cache";
  const links = await getNavLinks();
  return <nav>{/* ... */}</nav>;
}
```

```tsx
// Cache a data-fetching function with a profile and invalidation tag
import {
  unstable_cacheLife as cacheLife,
  unstable_cacheTag as cacheTag,
} from 'next/cache';

async function getProducts() {
  "use cache";
  cacheLife('hours'); // built-in: 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks' | 'max'
  cacheTag('products');
  return db.products.findMany();
}
```

**Cache invalidation APIs (v16):**

```ts
import { revalidateTag, updateTag, refresh } from 'next/cache';

// revalidateTag — stale-while-revalidate; 2nd arg (cacheLife profile) now required
revalidateTag('products', 'max');

// updateTag — Server Actions only; expires + immediately re-fetches (read-your-writes)
'use server';
export async function updateProduct(id: string, data: Product) {
  await db.products.update(id, data);
  updateTag(`product-${id}`);
}

// refresh — Server Actions only; re-renders uncached dynamic regions without touching cache
'use server';
export async function markRead(id: string) {
  await db.notifications.markAsRead(id);
  refresh();
}
```

> **Migration from v15:** Replace `experimental.ppr: true` / `experimental.dynamicIO: true` with `cacheComponents: true`. The single-argument `revalidateTag('tag')` form is deprecated — add a cacheLife profile as the second argument.

### 11. React Compiler (stable, opt-in)

Automatic memoization — eliminates manual `useMemo`/`useCallback`:

```bash
npm install babel-plugin-react-compiler@latest
```

```ts
// next.config.ts
const nextConfig = {
  reactCompiler: true, // stable in v16, off by default; increases compile time
};
```

### 12. Async Dynamic APIs — BREAKING CHANGE (v16)

`cookies()`, `headers()`, and `draftMode()` are now async:

```tsx
import { cookies, headers } from 'next/headers';

export default async function Page() {
  const cookieStore = await cookies();
  const headersList = await headers();

  const token = cookieStore.get('token');
  const ua = headersList.get('user-agent');
}
```

### 13. Metadata & SEO

Use the built-in `Metadata` API — never manually add `<head>` tags:

**Static metadata:**

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | My Company',
  description: 'Learn about our story and mission.',
  openGraph: {
    title: 'About Us | My Company',
    description: 'Learn about our story and mission.',
    images: ['/assets/images/og-about.jpg'],
  },
};
```

**Dynamic metadata — v16 requires awaiting params:**

```tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: `${post.title} | Blog`,
    description: post.excerpt,
  };
}
```

### 14. Font Loading

Use `next/font` in the root layout — **never** import fonts via CSS `@import` or `<link>` tags:

```tsx
// app/layout.tsx
import { Tinos, Poppins } from 'next/font/google';
import '@/_styles/globals.scss';

const tinos = Tinos({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-tinos',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tinos.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

Then reference in SCSS via CSS variables:

```scss
.title {
  font-family: var(--font-tinos), serif;
}
.body {
  font-family: var(--font-poppins), sans-serif;
}
```

### 15. Image Usage

Always use `next/image` — never raw `<img>` tags for content images (only use `<img>` for decorative SVG icons). All the images must be provided with explicit `width` and `height` or use `fill` layout with a positioned parent to prevent cumulative layout shift (CLS).

**v16 image default changes:**

| Setting | v15 default | v16 default |
|---|---|---|
| `minimumCacheTTL` | 60s | 14400s (4 hours) |
| `imageSizes` | includes `16` | `16` removed |
| `qualities` | full range | `[75]` — quality prop coerced to nearest value |
| `dangerouslyAllowLocalIP` | allowed | blocked (set `true` only for private networks) |
| `maximumRedirects` | unlimited | 3 max |

```tsx
import Image from 'next/image';

// Above-the-fold (priority loads eagerly)
<Image
  src="/assets/images/homepage/hero.jpg"
  alt="Hero banner"
  width={1920}
  height={800}
  priority
  sizes="100vw"
  className={styles.heroImage}
/>

// Below-the-fold (lazy by default)
<Image
  src="/assets/images/about-us/team.jpg"
  alt="Our team"
  width={600}
  height={400}
  sizes="(max-width: 1200px) 100vw, 600px"
  className={styles.teamImage}
/>
```

**Rules:**

- Use `priority` only for above-the-fold (LCP) images
- Always provide meaningful `alt` text
- Always provide `sizes` for responsive images
- Use `fill` + `position: relative` container for unknown image dimensions

```tsx
<div className={styles.imageWrapper}> {/* position: relative; aspect-ratio: 16/9 */}
  <Image src="..." alt="..." fill sizes="100vw" className={styles.image} />
</div>
```

- Do **not** use `next/legacy/image` — deprecated in v16; use `next/image`

### 16. Data Fetching

**Server Component (preferred — no loading state needed):**

```tsx
// app/blog/page.tsx — Server Component
export default async function BlogPage() {
  const posts = await getPosts(); // runs on the server, no API exposed
  return <PostGrid posts={posts} />;
}
```

**Route Handler (API endpoints):**

```tsx
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  // process...
  return NextResponse.json({ success: true });
}
```

**Client-side fetching (only when necessary):**

```tsx
'use client';
import { useState, useEffect } from 'react';

export default function LiveWidget() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(setData);
  }, []);

  if (!data) return <div>Loading...</div>;
  return <div>{/* render */}</div>;
}
```

**Caching guidance (v16 with `cacheComponents: true`):**

With `cacheComponents: true`, all fetches are dynamic by default. Use `"use cache"` to opt in (see section 10):

```tsx
async function getCachedData() {
  "use cache";
  cacheLife('hours');
  return db.things.findMany();
}
```

Without `cacheComponents`, the legacy fetch cache options still work:

```tsx
// Revalidate every 60 seconds
const data = await fetch('https://api.example.com/data', {
  next: { revalidate: 60 },
});

// No cache
const data = await fetch('https://api.example.com/data', {
  cache: 'no-store',
});
```

### 17. Error Handling

```tsx
// app/error.tsx — must be a Client Component
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

```tsx
// app/not-found.tsx
export default function NotFound() {
  return (
    <section>
      <h1>404 — Page Not Found</h1>
    </section>
  );
}
```

---

## Pages & Route Mapping

### Route to Component Folder Convention

| Page | Route | Component Folder |
|---|---|---|
| Homepage | `/` | `components/Homepage/` |
| About Us | `/about-us` | `components/AboutUs/` |
| Contact Us | `/contact-us` | `components/ContactUs/` |
| Services | `/services` | `components/Services/` |
| Blog | `/blog` | `components/Blog/` |
| *(add pages as needed)* | | |

### Example Page File

```tsx
// app/about-us/page.tsx
import type { Metadata } from 'next';
import PageHero from '@/components/AboutUs/PageHero/PageHero';
import PageContent from '@/components/AboutUs/PageContent/PageContent';
import PageSection from '@/components/AboutUs/PageSection/PageSection';

export const metadata: Metadata = {
  title: 'About Us | Company Name',
  description: 'Your page description here.',
};

export default function AboutPage() {
  return (
    <main>
      <PageHero />
      <PageContent />
      <PageSection />
    </main>
  );
}
```

---

## Image Pipeline

### Asset Folder Convention

All images live under `public/assets/images/<page-name>/`:

```
public/assets/images/
├── homepage/
│   └── hero/
│       ├── hero-480w.webp
│       ├── hero-768w.webp
│       ├── hero-1200w.webp
│       └── hero-1920w.webp
├── about-us/
└── common/
    └── og-default.jpg
```

### Responsive Image Sizes

Use `next/image` with proper `sizes` attribute to let the browser pick the right source:

```tsx
<Image
  src="/assets/images/homepage/hero/hero-1920w.webp"
  alt="Hero"
  width={1920}
  height={800}
  priority
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1920px"
/>
```

For Next.js to serve responsive variants automatically, configure `deviceSizes` in `next.config.ts` (already set in the config template above).

---

## Build & Development

### Commands

```bash
npm run dev                  # Turbopack dev server at http://localhost:3000 (default in v16)
npm run dev -- --webpack     # Opt out of Turbopack
npm run build                # Production build (Turbopack default)
npm run build -- --webpack   # Opt out of Turbopack
npm run start                # Start production server
npx eslint .                 # Lint (next lint no longer runs during build in v16)
```

> **v16 note:** `next lint` is removed from the build step. Run linting separately: `npx eslint .` or `npx biome check .`

> **v16 note:** `next dev` and `next build` use **separate output directories**, enabling concurrent execution without conflicts.

### Environment Variables

- **Never** hardcode secrets — use `.env.local` for local dev
- Prefix client-accessible vars with `NEXT_PUBLIC_`
- Add all `.env` files to `.gitignore`
- Do **not** use `serverRuntimeConfig` / `publicRuntimeConfig` — removed in v16; use env vars

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
API_SECRET_KEY=your-secret-here   # server-only, NOT prefixed
```

Access in code:

```ts
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL; // available in browser + server
const secret = process.env.API_SECRET_KEY;         // server-side only
```

---

## Development Workflow

### Adding a New Page

1. Create route file: `src/app/page-name/page.tsx`
2. Add `export const metadata` with `title` and `description`
3. Create components folder: `src/components/PageName/`
4. Create each section in its own subfolder:

```
src/components/PageName/
├── PageHero/
│   ├── PageHero.tsx
│   └── PageHero.module.scss
└── PageContent/
    ├── PageContent.tsx
    └── PageContent.module.scss
```

5. Import styles: `import styles from './PageHero.module.scss'`
6. Use `className={styles.className}` (never `class=`)
7. Combine with globals using template literals: `className={`${styles.content} container`}`
8. Add images to `public/assets/images/page-name/`
9. Build & verify: `npm run build`

### Combining CSS Module Classes with Global Classes

Use template literals:

```tsx
<div className={`${styles.content} container`}>
```

Or use the `clsx` library for complex conditions:

```tsx
import clsx from 'clsx';

<div className={clsx(styles.card, isActive && styles.cardActive, 'container')}>
```

### Creating SCSS Modules (Mobile-First)

```scss
@use '@/_styles/variables' as *;

.section {
  // Base = mobile & tablet
  padding: 60px 0;

  @media (width >= $breakpoint-laptop) {
    padding: 120px 0;
  }
}

.title {
  font-family: var(--font-tinos), serif;
  font-size: 28px;
  color: #414042;

  @media (width >= $breakpoint-laptop) {
    font-size: 50px;
  }
}

.description {
  font-family: var(--font-poppins), sans-serif;
  font-size: 14px;
  color: #505050;
  line-height: 1.6;

  @media (width >= $breakpoint-laptop) {
    font-size: 16px;
  }
}
```

---

## Typography

| Usage | Font Family | Weight | Mobile Size | Desktop Size |
|---|---|---|---|---|
| Section headings | Tinos, serif | 400 | 28–32px | 50px |
| Body text | Poppins, sans-serif | 400 | 13–14px | 14–16px |
| Card titles | Poppins, sans-serif | 400 | 20px | 25px |
| CTA buttons | Poppins, sans-serif | 600 | 16px | 18px |
| Labels / small | Poppins, sans-serif | 500 | 12–13px | 14px |

---

## Common Colors

| Name | Value | Usage |
|---|---|---|
| Dark text | `#414042` | Headings, card titles |
| Body text | `#505050` | Paragraphs, descriptions |
| Muted text | `#5b5b5b` | Secondary descriptions |
| Gold accent | `#cf9c51` | Dividers, accents, highlights |
| Primary blue | `#2e3192` | CTA buttons, blue sections |
| Blue hover | `#1f2175` | Button hover state |
| Blue gradient | `linear-gradient(180deg, #2e3192 64%, #131661 100%)` | Dark blue sections |
| Light gray bg | `#eee` | Alternating section backgrounds |
| Card bg | `#f2f2f4` | Card backgrounds |
| White | `#fff` | Card backgrounds, text on dark |

---

## Troubleshooting

### Common Issues

**"Cannot find module '@/...'"** — Check `tsconfig.json` has `"paths": { "@/*": ["./src/*"] }` and that the file exists at the correct path.

**"React hooks cannot be called in Server Components"** — Add `'use client'` at the top of the file. Keep data fetching in the Server parent.

**"useState/useEffect in Server Component"** — Same as above. Extract to a `'use client'` child component.

**"params/searchParams is not awaited" (v16)** — `params` and `searchParams` are now `Promise`s:

```tsx
// WRONG (v15)
export default function Page({ params }: { params: { slug: string } }) { ... }

// CORRECT (v16)
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
}
```

**"cookies()/headers()/draftMode() must be awaited" (v16)** — These are now async:

```tsx
import { cookies, headers } from 'next/headers';
const cookieStore = await cookies();
const headersList = await headers();
```

**"middleware.ts not intercepting requests" (v16)** — Rename `middleware.ts` → `proxy.ts` and the exported function from `middleware` to `proxy`.

**"Build fails with parallel routes" (v16)** — All parallel route slots need explicit `default.tsx` files returning `null` or calling `notFound()`.

**"experimental.ppr / experimental.dynamicIO not recognized" (v16)** — These config flags are removed. Use `cacheComponents: true` at the top level of `next.config.ts`.

**"revalidateTag() 2nd argument required" (v16)** — Add a cacheLife profile: `revalidateTag('tag', 'max')`. Use `updateTag()` in Server Actions for read-your-writes semantics.

**"Styles not applying"** — Verify CSS Module import (`import styles from './X.module.scss'`), use `className={styles.x}` not `class="x"`.

**Wrong media query syntax** — Use `@media (width >= $breakpoint-laptop)`, NOT `@media (min-width: 1200px)`.

**Background not full-width** — Apply background on `<section>`, not on `.container` div.

**Font not loading / layout shift** — Load fonts via `next/font` in `app/layout.tsx` and apply CSS variable classes on the `<html>` element.

**Image warnings in v16** — `next/legacy/image` is deprecated; use `next/image`. Note `qualities` default is now `[75]`.

**Client Component importing a Server Component** — Pass Server Components as `children` from a Server parent:

```tsx
// WRONG
'use client';
import ServerComponent from './ServerComponent'; // breaks the Server/Client boundary!

// CORRECT — pass as children from a Server parent
<ClientWrapper>
  <ServerComponent />
</ClientWrapper>
```

**Node version error** — Next.js 16 requires Node.js 20.9.0+. Run `node -v` to verify.

---

## Resources

- [Next.js 16 Release Notes](https://nextjs.org/blog/next-16)
- [Next.js Upgrade Guide (v16)](https://nextjs.org/docs/app/guides/upgrading/version-16)
- [Next.js Docs](https://nextjs.org/docs)
- [App Router — Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Cache Components](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents)
- [proxy.ts](https://nextjs.org/docs/app/getting-started/proxy)
- [next/image](https://nextjs.org/docs/app/api-reference/components/image)
- [next/font](https://nextjs.org/docs/app/api-reference/components/font)
- [Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [React 19.2 Announcement](https://react.dev/blog/2025/10/01/react-19-2)
- [SCSS Guide](https://sass-lang.com/guide)

---
