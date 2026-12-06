/** @type {import('next').NextConfig} */
const nextConfig = {
  // ESLint isn't installed in this project, so builds skip linting.
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Images are served as-is: the profile photo is already a small web copy.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
