import type { MetadataRoute } from "next";
import { palettes } from "@/design/tokens";

export const dynamic = "force-static";

/** What a phone needs to put MySous on its home screen: its name, its colours and the logo's app icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MySous",
    short_name: "MySous",
    description: "Find what goes with what, and why.",
    start_url: "/",
    display: "standalone",
    background_color: palettes.light.bg,
    theme_color: palettes.light.bg,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      // The tray sits inside the circle a maskable icon keeps, on paper that fills the rest.
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
