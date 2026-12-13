/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
