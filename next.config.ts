import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      { source: "/locations/vizag", destination: "/locations/visakhapatnam", permanent: true },
      { source: "/best-pesticides-in/vizag", destination: "/best-pesticides-in/visakhapatnam", permanent: true },
      { source: "/locations/bangalore", destination: "/locations/bengaluru", permanent: true },
      { source: "/best-pesticides-in/bangalore", destination: "/best-pesticides-in/bengaluru", permanent: true },
      { source: "/pesticides/fipronil", destination: "/pesticides/molecule/fipronil-termiticide-and-cockroach-gel", permanent: true },
      { source: "/pesticides/imidacloprid", destination: "/pesticides/molecule/imidacloprid-30-5-sc-termiticide", permanent: true },
      { source: "/pesticides/bifenthrin", destination: "/pesticides/molecule/bifenthrin-pre-construction-termite-chemical", permanent: true },
      { source: "/pesticides/bromadiolone", destination: "/pesticides/molecule/bromadiolone-rat-killer-wax-block", permanent: true },
      { source: "/pesticides/bti", destination: "/pesticides/molecule/bti-bacillus-thuringiensis-israelensis-larvicide", permanent: true },
      { source: "/pesticides/temephos", destination: "/pesticides/molecule/temephos-50-ec-mosquito-larvicide", permanent: true },
      { source: "/pesticides/azadirachtin", destination: "/pesticides/molecule/azadirachtin-neem-oil-bio-pesticide", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
