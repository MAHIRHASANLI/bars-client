import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 images:{
    dangerouslyAllowSVG: true,
  remotePatterns:[{protocol:"https", hostname:"commons.wikimedia.org"},{protocol:"https",hostname:"enerji-n.com",pathname: "/uploads/**",}]
 }
};

export default nextConfig;
