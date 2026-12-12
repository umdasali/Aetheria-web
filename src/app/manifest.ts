import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: Simple, secure Android apps`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#06080d",
    theme_color: "#06080d",
    lang: "en",
    categories: ["productivity", "utilities", "security"],
    icons: [
      { src: "/icons/v2/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/v2/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/v2/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
