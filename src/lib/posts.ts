import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";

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
  draft?: boolean;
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
    .filter((file) => {
      if (process.env.NODE_ENV !== "production") {
        return true;
      }

      const raw = fs.readFileSync(path.join(sectionDir, file), "utf8");
      const { data } = matter(raw);
      return !data.draft;
    })
    .map((file) => file.replace(/\.md$/, ""));
}

export async function getPostBySlug(section: string, slug: string) {
  const fullPath = path.join(postsDir, section, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: {
        light: "github-light",
        dark: "github-dark",
      },
      keepBackground: true,
    })
    .use(rehypeStringify)
    .process(content);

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
    draft: data.draft as boolean | undefined,

    contentHtml: processed.toString(),
  };
}

export function getAllPosts(section: string, cap?: number): PostMeta[] {
  let posts: PostMeta[] = [];

  if (section === "all") {
    const sections = fs.readdirSync(postsDir).filter((f) => {
      const sectionPath = path.join(postsDir, f);
      return fs.statSync(sectionPath).isDirectory();
    });

    for (const section of sections) {
      const section_posts = getAllPosts(section);
      posts = posts.concat(section_posts);
    }
  } else {
    const sectionDir = path.join(postsDir, section);
    const files = fs.readdirSync(sectionDir).filter((f) => f.endsWith(".md"));

    posts = files.map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(sectionDir, file), "utf8");
      const { data } = matter(raw);

      return {
        slug,
        title: data.title as string,
        type: data.type as "blog" | "news" | "essay",
        pubDate: data.pubDate as Date | undefined,
        updatedDate: data.updatedDate as Date | undefined,
        tags: data.tags?.sort() as string[] | undefined,
        description: data.description as string | undefined,

        draft: data.draft as boolean | undefined,
      };
    });
  }

  return posts
    .sort((a, b) => {
      if (!a.pubDate) return 1;
      if (!b.pubDate) return -1;
      return b.pubDate.getTime() - a.pubDate.getTime();
    })
    .slice(0, cap !== undefined ? cap : posts.length)
    .filter(
      (post) => (process.env.NODE_ENV == "production" ? !post.draft : true), // filter out drafts in production
    );
}

export function getPostsCount(section: string): number {
  const sectionDir = path.join(postsDir, section);
  if (section !== "all" && !fs.existsSync(sectionDir)) {
    return 0;
  }
  return getAllPosts(section).length;
}
