import { Gemunu_Libre, Yaldevi } from "next/font/google";
import { asset, basePath, profile, siteUrl } from "@/data/site";
import "./globals.css";

// Both families come from Mooniak, a type foundry in Sri Lanka.
const display = Gemunu_Libre({ subsets: ["latin"], variable: "--font-display" });
const body = Yaldevi({ subsets: ["latin"], variable: "--font-body" });

const title = "Sonal Pathinayaka, software engineer";
const ogImage = `${siteUrl}${basePath}/og.png`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Sonal Pathinayaka" },
  description: `${profile.intro} Open to remote work.`,
  alternates: { canonical: `${siteUrl}${basePath}/` },
  openGraph: {
    title,
    description: profile.intro,
    url: `${siteUrl}${basePath}/`,
    type: "website",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Sonal Pathinayaka on a misty hillside" }],
  },
  twitter: { card: "summary_large_image", images: [ogImage] },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#c9dcec" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1b2b" },
  ],
};

// Runs before paint so a saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: "Software Engineer",
  url: `${siteUrl}${basePath}/`,
  image: `${siteUrl}${asset("/images/hillside.webp")}`,
  sameAs: [profile.github, profile.linkedin],
  address: { "@type": "PostalAddress", addressCountry: "LK" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
