/**
 * Notes when each public page last changed, for the sitemap: `npm run dates`.
 *
 * The production image has no git history, so this runs here and its file is
 * committed with the change. The date is the last commit that touched one of the
 * page's files, or today when one of them isn't committed yet.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { printOf, sitePages } from "../src/lib/site-pages.ts";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const today = new Date().toISOString().slice(0, 10);
const dates = {};
for (const page of sitePages().sort((a, b) => a.path.localeCompare(b.path))) {
    const open = git("status", "--porcelain", "--", ...page.files) !== "";
    dates[page.path] = { print: printOf(page), changed: open ? today : git("log", "-1", "--format=%cs", "--", ...page.files) };
}
writeFileSync("src/lib/page-dates.generated.json", `${JSON.stringify(dates, null, 2)}\n`);
console.log(`Dated ${Object.keys(dates).length} pages, the newest ${Object.values(dates).map((d) => d.changed).sort().at(-1)}.`);
