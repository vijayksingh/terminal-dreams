import type { MetadataRoute } from "next";
import dates from "@/lib/page-dates.generated.json";
import { printOf, SITE, sitePages } from "@/lib/site-pages";

/**
 * A date is only given when the page's files are the ones that were dated
 * (`npm run dates`). A wrong date teaches search engines to ignore the rest.
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const known = dates as Record<string, { print: string; changed: string }>;
    return sitePages().map((page) => ({
        url: `${SITE}${page.path}`,
        ...(known[page.path]?.print === printOf(page) ? { lastModified: known[page.path].changed } : {}),
    }));
}
