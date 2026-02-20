import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components";
import WhatsAppButton from "@/components/WhatsAppButton";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Firo Vet - Cuidamos a Quien Más Amas 🐾",
  description:
    "Clínica veterinaria moderna con atención integral para mascotas. Consultas, vacunación, cirugía, estética canina, urgencias 24/7. Veterinarios certificados con amor por los animales.",
  keywords:
    "veterinaria, clínica veterinaria, mascotas, perros, gatos, vacunación, cirugía veterinaria, estética canina, urgencias veterinarias, desparasitación, esterilización, consulta veterinaria, cuidado animal",
  authors: [{ name: "Dra. María López" }],
  creator: "Firo Vet",
  publisher: "Firo Vet",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://www.firovet.com",
    siteName: "Firo Vet",
    title: "Firo Vet - Cuidamos a Quien Más Amas 🐾",
    description:
      "Clínica veterinaria con amor y tecnología. Consultas, urgencias 24/7, cirugía, estética y más. Tu mascota en las mejores manos.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Firo Vet - Clínica Veterinaria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Firo Vet - Cuidamos a Quien Más Amas 🐾",
    description:
      "Clínica veterinaria moderna con atención integral. Urgencias 24/7, consultas, cirugía y más. Veterinarios que aman a los animales.",
    images: ["/images/og-image.jpg"],
    creator: "@firovet",
  },
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
  alternates: {
    canonical: "https://www.firovet.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    "@id": "https://www.firovet.com",
    name: "Firo Vet",
    description:
      "Clínica veterinaria moderna especializada en atención integral de mascotas. Consultas, cirugía, urgencias 24/7, estética canina y más.",
    url: "https://www.firovet.com",
    telephone: "+52-555-000-0300",
    email: "contacto@firovet.com",
    image: "https://www.firovet.com/images/logo.jpg",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. de los Animales 234, Col. Jardines",
      addressLocality: "Ciudad de México",
      addressRegion: "CDMX",
      postalCode: "03100",
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.3651,
      longitude: -99.1707,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "15:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/FiroVet",
      "https://www.instagram.com/firovet",
      "https://www.tiktok.com/@firovet",
    ],
  };

  return (
    <html lang="es" className={nunito.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${nunito.className} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
