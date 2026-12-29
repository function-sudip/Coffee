
import { SITE_URL } from "./lib/site";

export default function sitemap() {
  const pages = [
    "",
    "/coffee-beans",
    "/coffee-brewing",
    "/espresso",
    "/coffee-history",
  ];

  return pages.map((page) => ({
    url: `${SITE_URL}${page}`,
    lastModified: new Date(),
  }));
}
