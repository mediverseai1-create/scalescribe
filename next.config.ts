import type { NextConfig } from "next";

// Production and development both build with Webpack (see package.json) for Hostinger compatibility.
const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
