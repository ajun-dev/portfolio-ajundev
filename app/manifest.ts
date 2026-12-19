import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arjuna Dwi Wijaksono (AjunDev) — UI/UX Designer & Frontend Developer",
    short_name: "AjunDev",
    description:
      "Portofolio resmi Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer & Frontend Developer yang berdomisili di Sukabumi, Jawa Barat.",
    start_url: "/",
    display: "standalone",
    background_color: "#F9F8F5",
    theme_color: "#1F3D2B",
    lang: "id",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
