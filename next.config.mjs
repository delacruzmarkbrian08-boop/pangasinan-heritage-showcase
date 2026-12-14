/**
 * Static export: `npm run build` writes plain HTML, CSS and JS files to /out.
 * No Node.js server runs in production, so the site can be deployed to any
 * static or JAMstack host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',
  // /sites/hundred-islands/ is written as /sites/hundred-islands/index.html,
  // which every static host serves without extra rewrite rules.
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
