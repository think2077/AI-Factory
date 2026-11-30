import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // emits /tools/<slug>/index.html so any static host resolves the detail
  // URLs without .html rewrite rules
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
