import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  swcMinify: true,
  env: {
    URL_BASE: 'http://localhost:3000',
    API_URL_BASE: 'http://localhost:8500/api/v4',
  },
  experimental: {
    optimizePackageImports: ['@chakra-ui/react'],
  },
  images: {
    domains: ['www.onma.top', 'lh3.googleusercontent.com'],
  },
};

export default nextConfig;
