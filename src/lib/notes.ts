import { getCollection } from "astro:content";

export const fmt = (d: Date) => d.toISOString().slice(0, 10);

export async function getNotes() {
  const notes = await getCollection("notes", (n) => !n.data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const tagUrl = (t: string) => `/notes-on-${slugify(t)}/`;
