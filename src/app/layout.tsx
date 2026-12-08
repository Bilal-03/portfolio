import type { Metadata } from "next";
import { Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bilalchoudhary.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bilal Choudhary — Product, Growth & AI",
  description:
    "CS (AI & ML) graduate bridging users, business, and technology—taking 0-to-1 ideas from user discovery to working products across FinTech, marketplaces, and product strategy.",
  keywords: [
    "Bilal Choudhary",
    "Associate Product Manager",
    "Product Manager",
    "Founder's Office",
    "Product Growth",
    "Product Analytics",
    "Applied AI",
    "FinTech",
  ],
  authors: [{ name: "Bilal Choudhary" }],
  openGraph: {
    title: "Bilal Choudhary — Product, Growth & AI",
    description:
      "Taking 0-to-1 ideas from user discovery to working products across FinTech, marketplaces, and product strategy.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilal Choudhary — Product, Growth & AI",
    description:
      "Taking 0-to-1 ideas from user discovery to working products across FinTech, marketplaces, and product strategy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${ibmPlexMono.variable}`}>
      <body className="font-poppins bg-[#121212] text-white selection:bg-[#ffdb70] selection:text-[#121212]">
        {children}
      </body>
    </html>
  );
}
