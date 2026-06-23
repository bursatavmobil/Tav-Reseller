import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com'
      },
      {
        protocol: 'https',
        hostname: 'bc.tavmobil.co.id'
      },
      {
        protocol: 'https',
        hostname: 'mytavbucket.s3.ap-southeast-2.amazonaws.com'
      }
      ,
      {
        protocol: 'https',
        hostname: 'i.pinimg.com'
      }
    ],
  },
};

export default nextConfig;
