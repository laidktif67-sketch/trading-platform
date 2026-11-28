import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gold Insight | Gold Market Intelligence",
  description:
    "Gold market insights, structured trading signals, AI assistance, and trading education.",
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