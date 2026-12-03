"use client";

import { ActionIcon, Kbd, Text, TextInput } from "@mantine/core";
import {
  Spotlight,
  spotlight,
  type SpotlightActionData,
  type SpotlightActionGroupData,
} from "@mantine/spotlight";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import Fuse from "fuse.js";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import type { PostMeta } from "../../lib/posts";
import { formatDate, PostTypeToPathMap } from "../../lib/utils";

export function SearchBar({
  posts,
  onClick,
  inDrawer = false,
}: {
  posts: PostMeta[];
  onClick?: () => void;
  inDrawer?: boolean;
}) {
  const router = useRouter();

  const actions: SpotlightActionData[] = useMemo(
    () =>
      posts.map((post) => ({
        id: `${post.type}-${post.slug}`,
        label: `${post.title} ${post.pubDate && "— " + formatDate(post.pubDate)}`,
        description: post.description,
        onClick: () =>
          router.push(`/${PostTypeToPathMap[post.type]}/${post.slug}`),
        rightSection: <Text>{post.type}</Text>,
      })),
    [posts, router],
  );

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: [
          { name: "title", weight: 2 },
          { name: "tags", weight: 1.5 },
          { name: "description", weight: 1 },
        ],
        threshold: 0.35,
      }),
    [posts],
  );

  const fuseFilter = (
    query: string,
    allActions: (SpotlightActionData | SpotlightActionGroupData)[],
  ) => {
    if (!query.trim()) {
      return allActions.slice(0, 6);
    }

    const matchedIds = new Set(
      fuse.search(query).map((r) => `${r.item.type}-${r.item.slug}`),
    );

    const filteredActions: (SpotlightActionData | SpotlightActionGroupData)[] =
      [];

    allActions.forEach((action) => {
      if ("id" in action) {
        if (matchedIds.has(action.id)) {
          filteredActions.push(action);
        }
        return;
      }

      const matchingActions = action.actions.filter((item) =>
        matchedIds.has(item.id),
      );
      if (matchingActions.length) {
        filteredActions.push({ ...action, actions: matchingActions });
      }
    });

    return filteredActions;
  };

  return (
    <>
      <TextInput
        visibleFrom={inDrawer ? undefined : "md"}
        placeholder="Search posts"
        readOnly
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          spotlight.open();
          onClick && onClick();
        }}
        leftSection={<MagnifyingGlassIcon size={18} />}
        rightSection={!inDrawer ? <Kbd size="xs">⌘K</Kbd> : undefined}
        rightSectionWidth={48}
        styles={{ input: { cursor: "pointer" } }}
        style={{
          width: inDrawer ? "calc(100% - var(--mantine-spacing-md) * 2)" : "",
          marginLeft: inDrawer ? "var(--mantine-spacing-md)" : "",
          marginRight: inDrawer ? "var(--mantine-spacing-md)" : "",
        }}
      />

      <ActionIcon
        size="lg"
        variant="default"
        radius="md"
        onClick={() => {
          spotlight.open();
          onClick && onClick();
        }}
        visibleFrom="sm"
        hiddenFrom="md"
      >
        <MagnifyingGlassIcon size={18} />
      </ActionIcon>

      <Spotlight
        actions={actions}
        filter={fuseFilter}
        nothingFound="No matching posts"
        shortcut={["mod + K", "/"]}
        scrollable
        maxHeight={380}
        searchProps={{
          leftSection: <MagnifyingGlassIcon size={20} />,
          placeholder: "Search by title, tag, or topic...",
        }}
      />
    </>
  );
}
