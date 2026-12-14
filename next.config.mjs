/**
 * GitHub Pages serves this repository's site from a sub-path,
 * https://<user>.github.io/<repository>/, so the deploy workflow
 * (.github/workflows/deploy.yml) builds with BASE_PATH=/<repository>.
 * Without BASE_PATH (npm run dev, npm run build) the site is served from /.
 */
const basePath = process.env.BASE_PATH ?? '';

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
  // Next.js adds basePath to <Link> hrefs and to its own scripts, styles and icons.
  basePath,
  // The Image atom builds its own /images/... URLs, so it reads the base path from here.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
