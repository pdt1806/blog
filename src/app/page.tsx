import { Container, Divider, Text, Title } from "@mantine/core";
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
        You can navigate to the <a href="/blogs">Blogs</a> section to read my
        blog posts, or check out the <a href="/news">News</a> section for the
        latest updates and announcements. If you want to read some of my essays,
        head over to the <a href="/essays">Essays</a> section.
      </Text>
      <Text mt="md">
        To visit my personal website, click{" "}
        <a
          href="https://bennynguyen.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </Text>
      <Text mt="md">
        Thank you for visiting, and I hope you find something interesting and
        enjoyable to read!
      </Text>
      <Divider my="xl" />
      <Title fw={600}>Newest Posts</Title>
      <PostsList type="all" cap={10} showType />
    </Container>
  );
};

export default Home;
