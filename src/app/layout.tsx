import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

// Archivo is a grotesque built for retail and editorial use. Its width axis gives the wide, heavy
// display face sporting goods signage uses, and the normal width stays readable for product copy.
const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Search Entry Lab",
  description:
    "A Next.js demo focused on navigation, search suggestions, and faceted retail discovery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
