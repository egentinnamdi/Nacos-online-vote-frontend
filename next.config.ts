import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        // Proxy port 3000 to port 8000 to prevent CORS errors
        source: "/api/:path*",
        destination: "https://enacos-vote-api.onrender.com/api/:path*",
      },
    ];
  },
};

export default nextConfig;
