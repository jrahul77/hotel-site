import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — Luxury Hospitality, Boutique Stays & Property Management ERP`,
  description:
    `Explore our boutique properties, inspect real-time room categories, amenities, and nightly rates, and send direct reservation inquiries — powered straight from ${BRAND_LOGO_TEXT} ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-[#F7F3EC] text-[#231F1B] antialiased selection:bg-[#9A6B42]/20 selection:text-[#231F1B]">
        {children}
      </body>
    </html>
  );
}
