/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // NEXT_EXPORT=1 untuk static export (folder out/)
  ...(process.env.NEXT_EXPORT === '1' ? { output: 'export', images: { unoptimized: true } } : {}),
};

module.exports = nextConfig;
