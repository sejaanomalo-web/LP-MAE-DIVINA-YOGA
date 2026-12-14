import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    // Sem a variante 3840px: telas retina grandes recebem 2048px, bem mais leve e rápido de gerar.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    qualities: [50, 75],
    // Mantém as versões otimizadas em cache por 31 dias (padrão: 4h), evitando reprocessar após cada deploy.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      {
        source: "/eventos/sangha-de-estudos",
        destination: "/eventos/encontros-de-estudo-vedanta",
        permanent: true,
      },
      {
        source: "/eventos/agni-noite-de-presenca",
        destination: "/eventos/tarde-na-india",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/:dir(images|videos|brand)/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/admin/leads/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
