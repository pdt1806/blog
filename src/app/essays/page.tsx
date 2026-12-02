import { Container, Text, Title } from "@mantine/core";
import PostsList from "../../components/PostsList";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "Essays",
  description:
    "This is where I share the essays I wrote during my time in high school.",
  path: "/essays",
});

const Essays = () => {
  return (
    <Container>
      <Title fw={600}>Essays</Title>
      <Text mt="md">
        This is where I share the essays I wrote during my time in high school.
        Pretty much all of them are English essays, but I also wrote a few
        essays for my US History class.
      </Text>

      <PostsList type="essays" />
    </Container>
  );
};

export default Essays;
