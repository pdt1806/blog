import { Container, Text, Title } from "@mantine/core";
import PostsList from "../../components/PostsList";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "News",
  description:
    "This is where you'll find the latest updates and announcements.",
  path: "/news",
});

const News = () => {
  return (
    <Container>
      <Title fw={600}>News</Title>
      <Text mt="md">
        This is where you'll find the latest updates and announcements. But
        honestly, do I even have any news to share? Probably not, but I'll keep
        this section updated if I ever do.
      </Text>

      <PostsList type="news" />
    </Container>
  );
};

export default News;
