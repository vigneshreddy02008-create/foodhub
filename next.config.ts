import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ============ Image Optimization ============
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },

  // ============ Performance ============
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },

  // ============ Code Protection ============
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: {
      exclude: ['error', 'warn'],
    },
    reactRemoveProperties: {
      properties: ['^data-testid$'],
    },
  },

  // ============ Security ============
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
