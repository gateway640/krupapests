import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandName,
    short_name: "Krupa Pest",
    description: `${SITE_CONFIG.taglineMain} — ${SITE_CONFIG.taglineHero}`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f6b33",
    icons: [
      {
        src: "/images/krupa-banner.jpg",
        sizes: "1200x630",
        type: "image/jpeg",
      },
    ],
  };
}
