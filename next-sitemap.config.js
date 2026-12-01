/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://desaisystems.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, path) => {
    let canonicalPath = path;

    if (path === "/about") {
      canonicalPath = "/about-us";
    } else if (path === "/blog") {
      canonicalPath = "/blogs";
    } else if (path.startsWith("/blog/")) {
      canonicalPath = `/blogs${path.slice("/blog".length)}`;
    } else if (path === "/contact") {
      canonicalPath = "/contact-us";
    }

    return {
      loc: canonicalPath,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};