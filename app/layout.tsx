import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IB Sobayo — Product Designer",
  description: "Product Designer II at Yahoo Mail. I design for email products used by millions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
