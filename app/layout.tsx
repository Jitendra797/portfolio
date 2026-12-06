import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { SiteHeader } from "@/components/home/site-header";
import { Footer } from "@/components/home/footer";
import { siteUrl } from "@/data/home_data";
import type React from "react";

const inter = Inter({ subsets: ["latin"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = "Jitendra Maddi · Software Engineer";
const description =
  "Software engineer building scalable full-stack web apps with React, Next.js, Node.js and AWS.";

export const metadata: Metadata = {
  // Lets the link preview image resolve to an absolute URL on the live site.
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Jitendra Maddi",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The site is dark-only: the `dark` class turns on the dark color tokens.
    <html lang="en" className="dark">
      <body className={`${inter.className} ${mono.variable}`}>
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
