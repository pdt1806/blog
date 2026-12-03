import "@mantine/core/styles.css";
import "@mantine/spotlight/styles.css";
import type { Metadata } from "next";
import Footer from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { getAllPosts } from "../lib/posts";
import "./globals.css";
import Providers from "./providers";

const siteTitle = "stdout: benny's thoughts | Benny Nguyen's personal blog";
const siteDescription =
  "A place to share my thoughts, ideas, and experiences. And any other random stuff I want to write about.";

export const metadata: Metadata = {
  metadataBase: new URL("https://stdout.bennynguyen.dev"),
  title: siteTitle,
  description: siteDescription,
  applicationName: "stdout: benny's thoughts",
  authors: [{ name: "Benny Nguyen" }],
  creator: "Benny Nguyen",
  publisher: "Benny Nguyen",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://stdout.bennynguyen.dev",
    siteName: "stdout: benny's thoughts",
    locale: "en_US",
    type: "website",
    // images: [{ url: "/og-image.png", width: 1200, height: 630, alt: siteTitle }],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    // images: ["/twitter-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const posts = getAllPosts("all");

  return (
    <html lang="en">
      <body
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Providers>
          <Navbar posts={posts} />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
