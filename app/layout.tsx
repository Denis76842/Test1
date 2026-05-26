import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: {
    default: "25 Регион — прямые поставки химии, сырья и оборудования из Азии",
    template: "%s · 25 Регион",
  },
  description: company.description,
  keywords: [
    "поставки из Китая",
    "промышленная химия оптом",
    "ВЭД",
    "таможенное оформление",
    "буровая химия",
    "агрохимия",
    "оборудование из Азии",
  ],
  openGraph: {
    title: "25 Регион — прямые поставки из Азии",
    description: company.description,
    type: "website",
    locale: "ru_RU",
    siteName: "25 Регион",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  alternateName: company.name,
  description: company.description,
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address,
    addressCountry: "RU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
