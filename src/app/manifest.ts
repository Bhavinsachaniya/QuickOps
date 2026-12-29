import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QuickOps — Technology Consulting & Digital Engineering",
    short_name: "QuickOps",
    description:
      "QuickOps brings strategy, design and engineering together to build dependable digital products.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#02029a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
