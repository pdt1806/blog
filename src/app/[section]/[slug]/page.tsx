import { Badge, Box, Container, Image, Text, Title } from "@mantine/core";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "../../../lib/posts";
import { createPageMetadata } from "../../../lib/seo";
import { formatDate } from "../../../lib/utils";

const SECTIONS = ["blogs", "news", "essays"] as const;
type Section = (typeof SECTIONS)[number];

export const dynamicParams = false;

export async function generateStaticParams() {
  return SECTIONS.flatMap((section) =>
    getAllSlugs(section).map((slug) => ({ section, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: Section; slug: string }>;
}) {
  const { section, slug } = await params;
  const post = await getPostBySlug(section, slug);

  if (process.env.NODE_ENV === "production" && post.draft) {
    notFound();
  }

  return createPageMetadata({
    title: post.title,
    description:
      post.description?.trim() ||
      (post.pubDate
        ? `Published on ${formatDate(post.pubDate)}`
        : "Read this post on Benny Nguyen's personal blog."),
    path: `/${section}/${slug}`,
    image: post.coverImage,
    type: "article",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ section: Section; slug: string }>;
}) {
  const { section, slug } = await params;
  const post = await getPostBySlug(section, slug);

  if (process.env.NODE_ENV === "production" && post.draft) {
    notFound();
  }

  return (
    <Box>
      {post.coverImage && (
        <Image
          src={post.coverImage}
          alt={post.coverAlt || "Cover image"}
          h={{ base: 240, md: 360 }}
          mt="-xl"
          mb="xl"
          style={{
            objectFit: "cover",
            objectPosition: post.coverPosition || "center",
          }}
        />
      )}
      <Container>
        <Link href={`/${section}`} className="...">
          ← Back to {section.charAt(0).toUpperCase() + section.slice(1)}
        </Link>
        {post.draft && (
          <Box mt="md">
            <Badge mr="xs" mt="xs" variant="filled" size="lg" color="red">
              DRAFT
            </Badge>
          </Box>
        )}
        {post.tags && post.tags.length > 0 && (
          <Box mt="md">
            {post.tags.map((tag) => (
              <Badge key={tag} mr="xs" mt="xs" variant="outline">
                {tag}
              </Badge>
            ))}
          </Box>
        )}
        <Title fw={600} mt="md">
          {post.title}
        </Title>
        {post.pubDate && (
          <Title order={4} fw={400} mt="md">
            {formatDate(post.pubDate)}
          </Title>
        )}
        {post.updatedDate && (
          <Title order={4} fw={400} mt="xs" fs="italic">
            Updated: {formatDate(post.updatedDate)}
          </Title>
        )}
        <Text mt="xl" fs="italic" lh={1.75}>
          {post.description}
        </Text>
        <Box
          className="post-content"
          mt="xl"
          style={{ overflowWrap: "anywhere", lineHeight: 1.75 }}
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </Container>
    </Box>
  );
}
