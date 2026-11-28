import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gold Insight | Smarter Gold Market Analysis",
  description:
    "Gold market analysis, trading signals, AI assistance, and trading education in one platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}