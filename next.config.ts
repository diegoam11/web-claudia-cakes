import type { NextConfig } from 'next';

const mediaHostname = process.env.NEXT_PUBLIC_MEDIA_HOSTNAME || 'media.claudiacakes.site';

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: mediaHostname,
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.claudiacakes.site',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
