import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // transpilePackages enables proper workspace package imports in Next.js 16
  transpilePackages: ['@aether/design-tokens'],
  // Stricter TypeScript checking at build time
  typescript: {
    ignoreBuildErrors: false,
  },
  // Statically typed routing (Next.js 16 — moved out of experimental)
  typedRoutes: true,
};

export default nextConfig;
