import type { MetadataRoute } from "next";

// Lets Sundial be added to the Dock (Safari: File > Add to Dock), a phone's Home Screen or
// installed from Chrome, opening in a window of its own at the bare address. Paths carry the
// basePath by hand: manifest values are not rewritten. An installed copy keeps its own board.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/sundial/",
    name: "Sundial",
    short_name: "Sundial",
    description: "A time zone board where every row keeps its own date and every strip is coloured by the real sun over that city.",
    start_url: "/sundial/",
    scope: "/sundial/",
    display: "standalone",
    background_color: "#FFF8E7",
    theme_color: "#FEC94E",
    icons: [
      { src: "/sundial/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/sundial/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
