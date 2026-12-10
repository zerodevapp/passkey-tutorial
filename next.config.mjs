import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  output: 'export',
  // Dev-only routes use the .dev.tsx suffix so they are excluded from the static export.
  pageExtensions:
    phase === PHASE_DEVELOPMENT_SERVER
      ? ['dev.tsx', 'tsx', 'ts', 'jsx', 'js']
      : ['tsx', 'ts', 'jsx', 'js'],
});

export default nextConfig;
