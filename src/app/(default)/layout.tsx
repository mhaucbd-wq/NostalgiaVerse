import type { ReactNode } from "react";
import { metadata, viewport, themeScript } from "@/lib/site-metadata";
import "../globals.css";

export { metadata, viewport };

export default function DefaultRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
