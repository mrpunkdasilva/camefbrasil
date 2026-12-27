import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.subtitle} em ${SITE_CONFIG.address.city} - ${SITE_CONFIG.address.state}`,
  description:
    "Câmara privada de mediação, conciliação e arbitragem extrajudicial no Centro de Francisco Morato - SP. Atendimento sigiloso, imparcial e orientado pelas Leis 13.140/2015 e 9.307/1996.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.subtitle}`,
    description:
      "Resolução extrajudicial de conflitos com sigilo, agilidade e segurança jurídica em Francisco Morato e região.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
