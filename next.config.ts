import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  env: {
    URL_BASE: 'http://localhost:3000',
    SITE_URL: 'https://www.onma.me',
    SERVER_URL: 'http://localhost:8500',
    API_URL_BASE: 'http://localhost:8500/api/v4',
  },
  experimental: {
    optimizePackageImports: ['@chakra-ui/react'],
  },
  productionBrowserSourceMaps: false,
  async rewrites() {
    return [
      {
        source: '/img/:path*',
        destination: 'http://localhost:8500/img/:path*',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/manga/:slug',
        destination: '/manga/:slug/sub/chapters#chapter-info',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8500',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.onma.me',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
