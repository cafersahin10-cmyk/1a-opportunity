import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "1A Opportunities – Geld verdienen & Abikasse füllen",
  description:
    "Finde Opportunities für Schüler, verdiene Geld, unterstütze deine Abikasse und entdecke Angebote von Unternehmen in deiner Region.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="antialiased bg-neutral-950 text-neutral-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
