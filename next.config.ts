import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,

  env: {
    // Backend API
    NEXT_PUBLIC_API_URL: "http://77.237.239.25:5000/api",
    NEXT_PUBLIC_API_BASE_URL: "http://77.237.239.25:5000/api",

    // Storage
    NEXT_PUBLIC_STORAGE_URL: "http://77.237.239.25:5000",

    // Public Frontend
    NEXT_PUBLIC_WAPI_FRONT_URL: "https://botifyai.cloud",

    // Socket Server
    NEXT_PUBLIC_SOCKET_URL: "http://77.237.239.25:5000",
  },

  redirects: async () => [
    {
      source: "/",
      destination: "/auth/login",
      permanent: true,
    },
  ],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
      {
        protocol: "http",
        hostname: "77.237.239.25",
        port: "5000",
      },
    ],
  },
};

export default nextConfig;