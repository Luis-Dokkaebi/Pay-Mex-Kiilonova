import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "pay-mex-kiilonova · BITINVESTMENT x KIILONOVA x PAY MEX",
  description: "Autonomous Finance & Trade Venture Studio. Propuesta de colaboración (demo): Kiilonova, Pay Mex y 22 tesis de venture building. No es una oferta de inversión vinculante.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1630",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
