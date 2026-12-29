import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
     unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [{
      protocol: "https",
      hostname: "localhost",
      port: "7078",
      pathname: "/uploads/**",
    },
    {
      protocol: "https",
      hostname: "api.bars.az",
      pathname: "/uploads/**",
    },]
  }
};

export default nextConfig;
