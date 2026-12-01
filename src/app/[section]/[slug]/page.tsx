// app/[section]/[slug]/page.tsx
import { Box, Container, Text, Title } from "@mantine/core";
import { getAllSlugs, getPostBySlug } from "../../../lib/posts";
import { formatDate } from "../../../lib/utils";

const SECTIONS = ["blogs", "news", "essays"] as const;
type Section = (typeof SECTIONS)[number];

export const dynamicParams = false;

export async function generateStaticParams() {
  return SECTIONS.flatMap((section) =>
    getAllSlugs(section).map((slug) => ({ section, slug })),
  );
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ section: Section; slug: string }>;
}) {
  const { section, slug } = await params;
  const post = await getPostBySlug(section, slug);

  return (
    <Container>
      <a href={`/${section}`}>← Back</a>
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
      <Text mt="xl" fs="italic">
        {post.description}
      </Text>
      <Box
        mt="xl"
        style={{ overflowWrap: "anywhere" }}
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </Container>
  );
}
