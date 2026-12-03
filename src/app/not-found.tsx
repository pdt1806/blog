import { Code, Container, Text, Title } from "@mantine/core";
import Link from "next/link";

const NotFound = () => {
  return (
    <Container>
      <Title fw={600}>
        <Code fz="h1">404: the forbidden realm</Code>
      </Title>
      <Text mt="md">
        You see, there are thoughts that should be shared, ideas that should be
        expressed, and experiences that should be recounted.
      </Text>
      <Text mt="md">
        But that also implies the existence of thoughts that should be kept to
        oneself, ideas that should remain unspoken, and experiences that are
        best left unshared.
      </Text>
      <Text my="md">
        In this case, it seems that the content you were seeking falls into the
        latter category. It is not available for public consumption, <i>ergo</i>
        , it remains an unsolved mystery.
      </Text>
      <Link href="/">Return to Homepage.</Link>
    </Container>
  );
};

export default NotFound;
