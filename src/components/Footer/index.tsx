import { Box, Container, Flex, Text } from "@mantine/core";
import Link from "next/link";
import { getPostsCount } from "../../lib/posts";

const Footer = () => {
  return (
    <Box
      component="footer"
      py="xl"
      mt="xl"
      style={{ borderTop: "1px solid #e0e0e0" }}
    >
      <Container>
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          gap={{ base: "xs", md: "none" }}
          align={{ base: "flex-start", md: "center" }}
        >
          <Text c="dimmed">
            &copy; {new Date().getFullYear()}{" "}
            <Link
              href="https://bennynguyen.dev"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit" }}
            >
              Benny Nguyen
            </Link>
          </Text>

          <Text c="dimmed">
            <span style={{ fontFamily: "monospace" }}>
              {getPostsCount("all")}
            </span>{" "}
            posts and counting!
          </Text>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;
