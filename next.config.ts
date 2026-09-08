import type { NextConfig } from 'next';
const pages = process.env.GITHUB_PAGES === 'true';
const nextConfig: NextConfig = pages ? {
  output: 'export',
  basePath: '/csci384-jupyter-tutorial',
  trailingSlash: true,
} : {};
export default nextConfig;
