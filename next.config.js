// Processed by Backstage Scaffolder (Nunjucks)
const repoName = "{{ values.name }}";
const basePath = `/${repoName}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // produce a static export into ./out
  output: 'export',

  // serve under https://<owner>.github.io/<repoName>/
  basePath,
  assetPrefix: `${basePath}/`,

  images: {
    // disable Next.js image optimization for static hosting
    unoptimized: true,
  },

  // ensure URLs end with /index.html for Pages compatibility
  trailingSlash: true,
};

module.exports = nextConfig;
