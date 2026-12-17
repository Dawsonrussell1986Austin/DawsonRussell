import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  pageExtensions: ['ts', 'tsx', 'mdx'],
  experimental: {
    mdxRs: false,
  },
  // Mirror the production edge rule on local builds and direct deployments.
  // The interactive portfolio owns the root document and its versioned assets.
  async rewrites() {
    const hub = 'https://dawsonrussell-hub.vercel.app';
    return [
      { source: '/', destination: hub + '/' },
      { source: '/hub-v1/:path*', destination: hub + '/hub-v1/:path*' },
    ];
  },
  async redirects() {
    return [
      // The Facebook lead form links to /privacy-policy.
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/films', destination: '/studio', permanent: false },
      { source: '/work', destination: '/studio', permanent: false },
      { source: '/projects', destination: '/#menu', permanent: false },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
