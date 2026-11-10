import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "الهه | عسل طبیعی",
    short_name: "الهه",
    description: "عسل طبیعی و خالص، مستقیم از زنبوردار",
    start_url: "/",
    display: "standalone",
    background_color: "#fdf6e3",
    theme_color: "#e9a21b",
    orientation: "portrait",
    lang: "fa",
    dir: "rtl",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
