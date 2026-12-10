import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { company } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${company.name} | Design. Engineering. Consultancy.`,
    template: `%s | ${company.name}`,
  },
  description:
    "RED (Resilient Envelope Design) is a specialist façade engineering consultancy: façade design, performance engineering, technical documentation, BIM, site quality assurance and project management.",
  applicationName: company.name,
  keywords: [
    "façade engineering",
    "facade consultant",
    "curtain wall design",
    "structural glass",
    "cladding",
    "BIM",
    "façade consultancy UAE",
  ],
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ce0005",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
