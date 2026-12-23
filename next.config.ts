import type { NextConfig } from "next";

// На GitHub Pages сайт собирается в статику и открывается из подкаталога.
const isPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = isPages
  ? { output: "export", basePath: "/fitness-tariffs", trailingSlash: true }
  : {};

export default nextConfig;
