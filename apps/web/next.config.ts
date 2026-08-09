import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // pin the workspace root: monorepo has a root-level lockfile alongside this app's
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
