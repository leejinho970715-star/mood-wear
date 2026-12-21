import { items, moods } from "./data";

const pages = process.env.GITHUB_PAGES === "true";
const root = pages
  ? "https://leejinho970715-star.github.io/mood-wear/"
  : "https://mood-wear.vercel.app/";

export const maps = {
  "sitemap-pages.xml": [
    "",
    "mood-check",
    "shop",
    "about",
    "white-paper",
    "pitch",
    "portfolio",
    ...["collection", "lookbook", "journal"].flatMap((section) => [
      section,
      ...moods.map((_, i) => section + "/" + i),
    ]),
  ],
  "sitemap-products.xml": items.map(({ id }) => "product/" + id),
};

export const indexUrl = root + "sitemap.xml";

export function sitemap(name?: keyof typeof maps) {
  const container = name ? "urlset" : "sitemapindex";
  const tag = name ? "url" : "sitemap";
  const entries = name ? maps[name] : Object.keys(maps);
  const lines = entries.map((path) => {
    const slash = name && pages && path ? "/" : "";
    return `  <${tag}><loc>${root}${path}${slash}</loc></${tag}>`;
  });
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<${container} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
      ...lines,
      `</${container}>`,
    ].join("\n"),
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
