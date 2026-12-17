import type { NextConfig } from 'next';

// Static export: `npm run build` writes plain files to /out, ready for Firebase Hosting.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // Dev server only: lets a phone on the same Wi-Fi open http://<this PC's IP>:3000.
  allowedDevOrigins: ['192.168.*.*'],
};

export default nextConfig;
