import type { NextConfig } from "next";

// Exportación estática: el sitio no tiene backend, API ni secretos.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
