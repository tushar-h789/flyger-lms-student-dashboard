import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["media.licdn.com", "localhost"],
  },
  output: "standalone",

};
export default nextConfig;
