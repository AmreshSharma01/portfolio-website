import type { Metadata, Viewport } from "next";
import { profile } from "@/data/profile";
import "./globals.css";

const description = `${profile.name}, ${profile.headline}. ${profile.intro.join(" ")}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} | Data Engineer`,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.siteUrl }],
  keywords: [
    "Data Engineer", "Calgary", "IBM", "Databricks", "PySpark", "Snowflake", "Azure", "AWS", "ETL", "Lakehouse",
  ],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} | Data Engineer`,
    description,
    images: [{ url: profile.ogImage.src, width: profile.ogImage.width, height: profile.ogImage.height, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | Data Engineer`,
    description,
    images: [profile.ogImage.src],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

// Applies the saved or system theme before first paint to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-white text-slate-700 antialiased dark:bg-slate-950 dark:text-slate-300">
        {children}
      </body>
    </html>
  );
}
