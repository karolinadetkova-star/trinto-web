import type { NextConfig } from 'next';

// Static export: `npm run build` writes plain files to /out, ready for Firebase Hosting.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
