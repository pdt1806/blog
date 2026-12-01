"use client";

import {
  Anchor,
  Burger,
  Container,
  Divider,
  Drawer,
  Flex,
  Group,
  ScrollArea,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import classes from "./index.module.css";

const links = [
  { link: "/blogs", label: "Blogs" },
  { link: "/news", label: "News" },
  { link: "/essays", label: "Essays" },
];

export function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);

  const items = links.map((link) => (
    <a key={link.label} href={link.link} className={classes.link}>
      {link.label}
    </a>
  ));

  return (
    <header className={classes.header}>
      <Container className={classes.inner}>
        <Flex
          gap={5}
          align="center"
          justify="space-between"
          style={{ flex: 1 }}
        >
          <Anchor
            ff="monospace"
            fz="xl"
            href="/"
            fw={700}
            c="black"
            style={{ textDecoration: "none" }}
          >
            stdout: benny's thoughts
          </Anchor>
          <Burger
            opened={opened}
            onClick={toggle}
            size="sm"
            hiddenFrom="sm"
            aria-label="Toggle navigation"
          />
        </Flex>

        <Group>
          <Group ml={50} gap={5} className={classes.links} visibleFrom="sm">
            {items}
          </Group>
          {/* search bar here */}
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        title="Navigation"
        hiddenFrom="sm"
        zIndex={1000000}
        position="right"
      >
        <ScrollArea h="calc(100vh - 80px" mx="-md">
          <Divider my="sm" />
          {/* search bar here */}
          {items}
        </ScrollArea>
      </Drawer>
    </header>
  );
}
