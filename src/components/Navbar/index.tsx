"use client";

import {
  ActionIcon,
  Burger,
  Button,
  Container,
  Divider,
  Drawer,
  Flex,
  Group,
  ScrollArea,
  Space,
  Text,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import { MoonIcon, SunIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { PostMeta } from "../../lib/posts";
import { SearchBar } from "../SearchBar";
import classes from "./index.module.css";

const links = [
  { link: "/blogs", label: "Blogs" },
  { link: "/news", label: "News" },
  { link: "/essays", label: "Essays" },
];

export function Navbar({ posts }: { posts: PostMeta[] }) {
  const [opened, { toggle, close }] = useDisclosure(false);

  const items = links.map((link) => (
    <Link
      key={link.label}
      href={link.link}
      className={classes.link}
      onClick={close}
    >
      {link.label}
    </Link>
  ));

  const { setColorScheme } = useMantineColorScheme();
  const mounted = useMounted();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });
  const displayedColorScheme = mounted ? computedColorScheme : "light";

  const toggleTheme = () => {
    setColorScheme(computedColorScheme === "dark" ? "light" : "dark");
  };

  return (
    <header className={classes.header}>
      <Container className={classes.inner}>
        <Flex
          gap={5}
          align="center"
          justify="space-between"
          style={{ flex: 1 }}
        >
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <Text ff="monospace" fz="xl" fw={700} c="inherit">
              stdout: benny's thoughts
            </Text>
          </Link>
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
          <SearchBar posts={posts} />
          <ActionIcon
            size="lg"
            variant="default"
            radius="md"
            onClick={toggleTheme}
            visibleFrom="sm"
          >
            {displayedColorScheme === "light" ? (
              <SunIcon size={18} />
            ) : (
              <MoonIcon size={18} />
            )}
          </ActionIcon>
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        title="Navigation"
        hiddenFrom="sm"
        zIndex={1000000}
        position="right"
        p={0}
      >
        <ScrollArea mx="-md">
          <Flex direction="column" gap={0} align="stretch">
            <Divider mb="sm" />
            <SearchBar posts={posts} onClick={close} inDrawer />
            <Space h="sm" />
            {items}
            <Button
              mt="md"
              variant="default"
              onClick={toggleTheme}
              style={{
                width: "calc(100% - var(--mantine-spacing-md) * 2)",
                marginLeft: "var(--mantine-spacing-md)",
                marginRight: "var(--mantine-spacing-md)",
              }}
            >
              {displayedColorScheme === "light"
                ? "Theme: Light"
                : "Theme: Dark"}
            </Button>
          </Flex>
        </ScrollArea>
      </Drawer>
    </header>
  );
}
