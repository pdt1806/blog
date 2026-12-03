export function formatDate(dateString: Date): string {
  const [year, month, day] = dateString
    .toISOString()
    .slice(0, 10)
    .split("-")
    .map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const PostTypeToPathMap = {
  blog: "blogs",
  news: "news",
  essay: "essays",
};
