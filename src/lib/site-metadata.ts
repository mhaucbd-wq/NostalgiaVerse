import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "NostalgiaVerse — Your Childhood Is Waiting",
    template: "%s · NostalgiaVerse",
  },
  description:
    "Play original retro games, rediscover traditional playground activities and explore childhood memories from around the world.",
  applicationName: "NostalgiaVerse",
  keywords: [
    "nostalgia",
    "retro games",
    "traditional games",
    "childhood memories",
    "school life",
    "playground games",
  ],
  authors: [{ name: "NostalgiaVerse" }],
  creator: "NostalgiaVerse",
  publisher: "NostalgiaVerse",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "NostalgiaVerse",
    title: "NostalgiaVerse — Your Childhood Is Waiting",
    description: "Play the past. Relive the memories. Explore the world.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NostalgiaVerse — Your Childhood Is Waiting",
    description: "Play the past. Relive the memories. Explore the world.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f0df" },
    { media: "(prefers-color-scheme: dark)", color: "#171225" },
  ],
};

export const themeScript = `try{var t=localStorage.getItem('nostalgiaverse-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`;
