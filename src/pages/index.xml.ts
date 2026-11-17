import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getNotes } from "../lib/notes";

export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: "zizlfz",
    description: "zizlfz",
    site: context.site!,
    items: notes.map((n) => ({ title: n.data.title, pubDate: n.data.date, link: `/notes/${n.id}/` })),
  });
}
