import { Badge, List, ListItem } from "@mantine/core";
import Link from "next/link";
import { getAllPosts } from "../../lib/posts";
import { formatDate, PostTypeToPathMap } from "../../lib/utils";

const BadgeColors: Record<string, string> = {
  blog: "blue",
  news: "green",
  essay: "orange",
};

const PostsList = ({
  type,
  cap,
  showType = false,
}: {
  type: "blogs" | "news" | "essays" | "all";
  cap?: number;
  showType?: boolean;
}) => {
  return (
    <List my="md" withPadding>
      {getAllPosts(type, cap).map((post) => (
        <ListItem key={post.slug} mb="0.25em">
          <Link href={`/${PostTypeToPathMap[post.type]}/${post.slug}`}>
            {post.title}
          </Link>
          {post.pubDate && (
            <time dateTime={formatDate(post.pubDate)}>
              {" "}
              — {formatDate(post.pubDate)}
            </time>
          )}
          {showType && (
            <Badge ml="sm" variant="outline" color={BadgeColors[post.type]}>
              {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
            </Badge>
          )}
          {post.draft && (
            <Badge ml="sm" variant="outline" color="red">
              Draft
            </Badge>
          )}
        </ListItem>
      ))}
    </List>
  );
};

export default PostsList;
