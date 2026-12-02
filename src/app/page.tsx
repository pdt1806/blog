import { Container, Divider, Text, Title } from "@mantine/core";
import Link from "next/link";
import PostsList from "../components/PostsList";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "Home",
  description:
    "This is a personal blog where I share my thoughts, ideas, and experiences. Feel free to explore the different sections and read the posts that interest you.",
  path: "/",
});

const Home = () => {
  return (
    <Container>
      <Title fw={600}>
        Welcome to{" "}
        <span style={{ fontFamily: "monospace" }}>
          stdout: benny's thoughts
        </span>
      </Title>
      <Text mt="md">
        This is a personal blog where I share my thoughts, ideas, and
        experiences. Feel free to explore the different sections and read the
        posts that interest you. I hope you find something valuable here!
      </Text>
      <Text mt="md">
        You can navigate to the <Link href="/blogs">Blogs</Link> section to read
        my blog posts, or check out the <Link href="/news">News</Link> section
        for the latest updates and announcements. If you want to read some of my
        essays, head over to the <Link href="/essays">Essays</Link> section.
      </Text>
      <Text mt="md">
        To visit my personal website, click{" "}
        <Link
          href="https://bennynguyen.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </Link>
        .
      </Text>
      <Text mt="md">
        Thank you for visiting, and I hope you find something interesting and
        enjoyable to read!
      </Text>
      <Divider my="xl" />
      <Title order={2} fw={600}>
        Newest Posts
      </Title>
      <PostsList type="all" cap={10} showType />
    </Container>
  );
};

export default Home;
