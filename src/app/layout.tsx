import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "V-One1 Technologies | One Ecosystem. Limitless Possibilities.",
  description:
    "V-One1 Technologies is building a connected ecosystem of SaaS products that help businesses manage, automate, and grow.",
  keywords: [
    "V-One1 Technologies",
    "SaaS ecosystem",
    "business software",
    "connected applications",
    "HR software",
    "CRM",
    "event management software",
    "meeting software",
    "accounting software",
    "business AI",
  ],
  openGraph: {
    title: "V-One1 Technologies | One Ecosystem. Limitless Possibilities.",
    description:
      "V-One1 Technologies is building a connected ecosystem of SaaS products that help businesses manage, automate, and grow.",
    type: "website",
    siteName: "V-One1 Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "V-One1 Technologies | One Ecosystem. Limitless Possibilities.",
    description:
      "V-One1 Technologies is building a connected ecosystem of SaaS products that help businesses manage, automate, and grow.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
