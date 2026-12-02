import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NostalgiaVerse — Your Childhood Is Waiting",
    short_name: "NostalgiaVerse",
    description:
      "Play original retro games, rediscover traditional playground activities and explore childhood memories from around the world.",
    start_url: "/en",
    display: "standalone",
    background_color: "#f7f0df",
    theme_color: "#171225",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
