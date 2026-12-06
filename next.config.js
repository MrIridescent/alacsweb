/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_BUILD_DIST_DIR || '.next',
  images: { unoptimized: true },
  poweredByHeader: false
};
module.exports = nextConfig;
