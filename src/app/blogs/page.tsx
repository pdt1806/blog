import { Container, Text, Title } from "@mantine/core";
import PostsList from "../../components/PostsList";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "Blogs",
  description: "This is where I share my thoughts, ideas, and experiences.",
  path: "/blogs",
});

const Blogs = () => {
  return (
    <Container>
      <Title fw={600}>Blogs</Title>
      <Text mt="md">
        This is where I share my thoughts, ideas, and experiences. My writing
        style here is more casual and personal, or academic with a bit of humor
        (if I decide to pull out some non-serious school assignments and put
        them here).
      </Text>

      <PostsList type="blogs" />
    </Container>
  );
};

export default Blogs;
