import { Badge } from "@mantine/core";
import Link from "next/link";
import { getAllPosts } from "../../lib/posts";
import { formatDate } from "../../lib/utils";

const BadgeColors: Record<string, string> = {
  blog: "blue",
  news: "green",
  essay: "orange",
};

const PostPathMap: Record<string, string> = {
  blog: "blogs",
  news: "news",
  essay: "essays",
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
    <ul>
      {getAllPosts(type, cap).map((post) => (
        <li key={post.slug}>
          <Link href={`/${PostPathMap[post.type]}/${post.slug}`}>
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
        </li>
      ))}
    </ul>
  );
};

export default PostsList;
