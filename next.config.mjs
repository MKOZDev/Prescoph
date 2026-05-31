/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "prescoph.local",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
