import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Muhammad Ahmed | ahmeddecodes",
    short_name: "ahmeddecodes",
    description: "Portfolio of Muhammad Ahmed, full-stack and mobile app developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#111827",
    theme_color: "#111827",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/brand-symbol-dark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
