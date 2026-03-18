import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cache Components — replaces experimental.ppr and experimental.dynamicIO from v15
  // All rendering is dynamic by default; use "use cache" to opt into caching
  cacheComponents: true,

  // React Compiler — stable in v16, off by default (increases compile time via Babel)
  // reactCompiler: true,

  // Turbopack is the default bundler — no config needed
  // Opt out: next dev --webpack  /  next build --webpack

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [480, 768, 1200, 1920],
  },
};

export default nextConfig;
