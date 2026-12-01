import fs from "fs";
import matter from "gray-matter";
import path from "path";
import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";

export type PostMeta = {
  slug: string;
  title: string;
  description?: string;
  pubDate?: Date;
  updatedDate?: Date;
};

const postsDir = path.join(process.cwd(), "content/");

export function getAllSlugs(section: string): string[] {
  const sectionDir = path.join(postsDir, section);

  if (!fs.existsSync(sectionDir)) {
    return [];
  }

  return fs
    .readdirSync(sectionDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export async function getPostBySlug(section: string, slug: string) {
  const fullPath = path.join(postsDir, section, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processed = await remark().use(gfm).use(html).process(content);

  return {
    slug,
    title: data.title as string,
    pubDate: data.pubDate as Date | undefined,
    updatedDate: data.updatedDate as Date | undefined,
    description: data.description as string | undefined,

    contentHtml: processed.toString(),
  };
}

export function getAllPosts(section: string): PostMeta[] {
  const sectionDir = path.join(postsDir, section);
  const files = fs.readdirSync(sectionDir).filter((f) => f.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(sectionDir, file), "utf8");
    const { data } = matter(raw);

    return {
      slug,
      title: data.title as string,
      pubDate: data.pubDate as Date | undefined,
      updatedDate: data.updatedDate as Date | undefined,
      description: data.description as string | undefined,
    };
  });

  // Sort newest first (swap a and b for oldest first)
  return posts.sort((a, b) => {
    if (!a.pubDate) return 1;
    if (!b.pubDate) return -1;
    return b.pubDate.getTime() - a.pubDate.getTime();
  });
}
