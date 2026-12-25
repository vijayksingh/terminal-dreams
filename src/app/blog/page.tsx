import type { Metadata } from "next";
import RetroBlog from "@/components/retro/RetroBlog";
import { getBlogListItems } from "@/lib/posts";
import { getRecipeListItems } from "@/lib/recipes";

export const metadata: Metadata = {
  title: "Blog",
  description: "Posts and interactive recipes about frontend architecture, agents and the small details of interfaces.",
  // The front page is this same list, so this is the one address to show.
  alternates: { canonical: "/" },
};

export default async function BlogIndexPage() {
  const posts = await getBlogListItems();
  const recipes = await getRecipeListItems();
  const all = [...posts, ...recipes].sort((a, b) => b.date.localeCompare(a.date));
  return <RetroBlog posts={all} />;
}
