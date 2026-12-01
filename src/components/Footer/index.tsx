import { Box, Container, Text } from "@mantine/core";

const Footer = () => {
  return (
    <Box
      component="footer"
      py="lg"
      mt="xl"
      style={{ borderTop: "1px solid #e0e0e0" }}
    >
      <Container>
        <Text c="dimmed">&copy; {new Date().getFullYear()} Benny Nguyen</Text>
      </Container>
    </Box>
  );
};

export default Footer;
