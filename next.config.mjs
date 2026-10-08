/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  images: {
    unoptimized: isDev,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.prescoph.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "http",
        hostname: "prescoph.local",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
