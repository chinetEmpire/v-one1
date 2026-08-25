import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "v-one1 Technologies | One Ecosystem. Limitless Possibilities.",
  description:
    "v-one1 Technologies is building a connected ecosystem of SaaS products that help businesses manage, automate, and grow.",
  keywords: [
    "v-one1 Technologies",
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
    title: "v-one1 Technologies | One Ecosystem. Limitless Possibilities.",
    description:
      "v-one1 Technologies is building a connected ecosystem of SaaS products that help businesses manage, automate, and grow.",
    type: "website",
    siteName: "v-one1 Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "v-one1 Technologies | One Ecosystem. Limitless Possibilities.",
    description:
      "v-one1 Technologies is building a connected ecosystem of SaaS products that help businesses manage, automate, and grow.",
  },
};

const themeBoot = `(function(){try{var t=localStorage.getItem("vthn-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
