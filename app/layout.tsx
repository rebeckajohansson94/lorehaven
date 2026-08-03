import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lorehaven",
  description: "A sanctuary for the devoted fantasy reader",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
