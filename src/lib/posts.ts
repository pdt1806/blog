import fs from "fs";
import matter from "gray-matter";
import path from "path";
import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";

export type PostMeta = {
  slug: string;
  title: string;
  type: "blog" | "news" | "essay";
  description?: string;
  pubDate?: Date;
  updatedDate?: Date;
  tags?: string[];
  coverImage?: string;
  coverAlt?: string;
  coverPosition?: string;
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
    type: data.type as "blog" | "news" | "essay",
    pubDate: data.pubDate as Date | undefined,
    updatedDate: data.updatedDate as Date | undefined,
    description: data.description as string | undefined,
    tags: data.tags?.sort() as string[] | undefined,
    coverImage: data.coverImage as string | undefined,
    coverAlt: data.coverAlt as string | undefined,
    coverPosition: data.coverPosition as string | undefined,

    contentHtml: processed.toString(),
  };
}

export function getAllPosts(section: string, cap?: number): PostMeta[] {
  if (section === "all") {
    const sections = fs.readdirSync(postsDir).filter((f) => {
      const sectionPath = path.join(postsDir, f);
      return fs.statSync(sectionPath).isDirectory();
    });

    let allPosts: PostMeta[] = [];
    for (const section of sections) {
      const posts = getAllPosts(section);
      allPosts = allPosts.concat(posts);
    }

    // Sort newest first (swap a and b for oldest first)
    allPosts.sort((a, b) => {
      if (!a.pubDate) return 1;
      if (!b.pubDate) return -1;
      return b.pubDate.getTime() - a.pubDate.getTime();
    });

    if (cap !== undefined) {
      return allPosts.slice(0, cap);
    }

    return allPosts;
  }

  const sectionDir = path.join(postsDir, section);
  const files = fs.readdirSync(sectionDir).filter((f) => f.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(sectionDir, file), "utf8");
    const { data } = matter(raw);

    return {
      slug,
      title: data.title as string,
      type: data.type as "blog" | "news" | "essay",
      pubDate: data.pubDate as Date | undefined,
      updatedDate: data.updatedDate as Date | undefined,
      // tags: data.tags?.sort() as string[] | undefined,
    };
  });

  // Sort newest first (swap a and b for oldest first)
  return posts
    .sort((a, b) => {
      if (!a.pubDate) return 1;
      if (!b.pubDate) return -1;
      return b.pubDate.getTime() - a.pubDate.getTime();
    })
    .slice(0, cap !== undefined ? cap : posts.length);
}

export function getPostsCount(section: string): number {
  if (section === "all") {
    const sections = fs.readdirSync(postsDir).filter((f) => {
      const sectionPath = path.join(postsDir, f);
      return fs.statSync(sectionPath).isDirectory();
    });

    return sections.reduce((count, section) => {
      const sectionDir = path.join(postsDir, section);
      const files = fs.readdirSync(sectionDir).filter((f) => f.endsWith(".md"));
      return count + files.length;
    }, 0);
  }

  const sectionDir = path.join(postsDir, section);
  if (!fs.existsSync(sectionDir)) {
    return 0;
  }
  const files = fs.readdirSync(sectionDir).filter((f) => f.endsWith(".md"));
  return files.length;
}
