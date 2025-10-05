import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
    assetPrefix: './',
  /* config options here */
    typescript: {
        ignoreBuildErrors: true,
    }
};

export default nextConfig;
