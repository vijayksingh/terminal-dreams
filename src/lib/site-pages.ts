/**
 * Every public page of the site with the files its words come from.
 *
 * `app/sitemap.ts` lists them for search engines, and `scripts/page-dates.mjs`
 * dates them. Only relative imports here, so that plain Node can load it too.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { SECTIONS } from "./frontend-design-data.ts";
import { CATEGORIES, LEARNING_PATHS } from "./principle-data.ts";

export const SITE = "https://dprophecyguy.com";
const ROOT = process.cwd();

export type SitePage = { path: string; files: string[] };

const files = (dir: string, end = /\.(mdx|ts)$/): string[] =>
    fs
        .readdirSync(path.join(ROOT, dir), { recursive: true, encoding: "utf8" })
        .filter((f) => end.test(f))
        .map((f) => `${dir}/${f}`)
        .sort();
const slug = (file: string) => path.basename(file).replace(/\.(mdx|ts)$/, "");
/** A post with fewer words than this is a sample, and nobody should be sent to it. */
const FEWEST = 150;
const words = (file: string) =>
    fs.readFileSync(path.join(ROOT, file), "utf8").replace(/^---[\s\S]*?\n---/, "").split(/\s+/).filter(Boolean).length;

export function sitePages(): SitePage[] {
    const blog = files("content/blog").filter((f) => words(f) >= FEWEST);
    const recipes = files("content/recipes");
    const principles = files("content/principles");
    const design = files("content/frontend-design");
    const cookbook = files("content/cookbook");
    const own = (page: string, more: string[] = []) => ({
        path: page,
        files: [`src/app${page}/page.tsx`, ...more],
    });
    const each = (at: string, list: string[]) =>
        [...new Set(list.map(slug))].map((s) => ({ path: `${at}/${s}`, files: list.filter((f) => slug(f) === s) }));
    const holds = (file: string, text: string) => fs.readFileSync(path.join(ROOT, file), "utf8").includes(text);

    return [
        { path: "/", files: ["src/app/blog/page.tsx", ...blog, ...recipes] },
        own("/about"),
        own("/recipes", recipes),
        own("/recipes/code-primitive", recipes.filter((f) => slug(f).startsWith("code-primitive-"))),
        own("/recipes/from-bespoke-to-semantic", recipes.filter((f) => slug(f).startsWith("from-bespoke-to-semantic-"))),
        own("/principles", principles),
        own("/frontend-design", ["src/lib/frontend-design-data.ts", ...design]),
        own("/cookbook", cookbook),
        own("/playground"),
        own("/guestbook"),
        own("/webring"),
        own("/footfall"),
        own("/footfall/privacy"),
        ...each("/blog", blog),
        ...each("/recipes", recipes),
        ...each("/principles", principles),
        ...each("/frontend-design", design),
        ...each("/cookbook", cookbook),
        // A list with nothing in it yet isn't offered.
        ...CATEGORIES.map((c) => ({ path: `/principles/category/${c.slug}`, files: principles.filter((f) => holds(f, `- ${c.slug}`)) })),
        ...LEARNING_PATHS.map((p) => ({ path: `/principles/path/${p.slug}`, files: principles.filter((f) => p.principles.includes(slug(f) as never)) })),
        ...SECTIONS.map((s) => ({ path: `/frontend-design/section/${s.slug}`, files: design.filter((f) => holds(f, `section: ${s.slug}`)) })),
    ].filter((p) => p.files.length > 0);
}

/** A fingerprint of everything a page's words come from. */
export const printOf = (page: SitePage) => {
    const hash = createHash("sha256");
    for (const f of page.files) hash.update(fs.readFileSync(path.join(ROOT, f)));
    return hash.digest("hex").slice(0, 16);
};
