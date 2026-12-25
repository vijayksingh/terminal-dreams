import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-pages";

/** Everyone may read everything, assistants too. Pages that shouldn't be found say so themselves. */
export default function robots(): MetadataRoute.Robots {
    return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE}/sitemap.xml` };
}
