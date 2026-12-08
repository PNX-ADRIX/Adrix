import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // static site: `npm run build` writes plain files to out/
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
