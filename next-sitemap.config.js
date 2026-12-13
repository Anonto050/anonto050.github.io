/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://anonto050.github.io',
  outDir: 'out',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
};
