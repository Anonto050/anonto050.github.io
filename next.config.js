// Static export for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is set by the deploy workflow:
//   ""                      when the repo is <user>.github.io (site at the root)
//   "/academic-portfolio"   when the repo is a project site
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	basePath,
	trailingSlash: true,
	images: {unoptimized: true},
	poweredByHeader: false,
	reactStrictMode: true,
};

module.exports = nextConfig;
