import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Suppress hydration warnings caused by browser extensions (e.g., Dark Reader)
  experimental: {
    // @ts-ignore - This is a valid experimental feature
    reactCompiler: false,
  },
};

export default nextConfig;
