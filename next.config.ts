import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Optimización de imágenes a formatos modernos AVIF y WebP
    formats: ["image/avif", "image/webp"],
    // Tamaños para distintas resoluciones de dispositivos
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Dominios externos permitidos
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
