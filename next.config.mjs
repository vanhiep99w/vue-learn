import { createMDX } from 'fumadocs-mdx/next';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  agentRules: false,
  output: 'export',
  distDir: 'dist',
  images: { unoptimized: true },
};

export default createMDX()(config);
