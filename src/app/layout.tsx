import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindMesh - Your Ideas. Connected.",
  description: "AI-driven personal knowledge graph that connects your notes, documents, and ideas into a visual network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
