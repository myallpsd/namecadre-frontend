import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import HostvibeHeadAssets from "@/components/hostvibe/includes/head";
import HostvibeFooterScripts from "@/components/hostvibe/includes/footer-scripts";
import "swiper/css/bundle";
import "./globals.css";
import "./hostvibe-header.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "NameCadre | Hostvibe React Port",
  description: "Hostvibe-inspired hosting landing page rebuilt in Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${syne.variable} ${dmSans.variable}`}>
      <head>
        <HostvibeHeadAssets />
      </head>
      <body className="hvx-theme-light font-body min-h-full flex flex-col">
        {children}
        <HostvibeFooterScripts />
      </body>
    </html>
  );
}
