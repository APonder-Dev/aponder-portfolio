/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  // Old project pages that no longer exist
  async redirects() {
    return [{ source: '/projects/astracontrol', destination: '/#work', permanent: true }]
  },
  transpilePackages: ['react-markdown', 'remark-gfm', 'rehype-highlight', 'rehype-slug'],
}

module.exports = nextConfig
