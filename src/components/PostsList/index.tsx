import Link from "next/link";
import { getAllPosts } from "../../lib/posts";
import { formatDate } from "../../lib/utils";

const PostsList = ({ type }: { type: "blogs" | "news" | "essays" }) => {
  return (
    <ul>
      {getAllPosts(type).map((post) => (
        <li key={post.slug}>
          <Link href={`/${type}/${post.slug}`}>{post.title}</Link>
          {post.pubDate && (
            <time dateTime={formatDate(post.pubDate)}>
              {" "}
              — {formatDate(post.pubDate)}
            </time>
          )}
        </li>
      ))}
    </ul>
  );
};

export default PostsList;
