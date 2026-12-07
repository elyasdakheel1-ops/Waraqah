
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ورقة | أكل بيتي",
  description: "اطلب منتجات ورقة أو تعرف على توفرها في الحاضنات",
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
