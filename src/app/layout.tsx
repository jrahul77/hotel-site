import type { Metadata } from "next";
import { Lora, Montserrat } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "thrumble.hotel — Luxury Hospitality, Boutique Stays & Property Management ERP",
  description:
    "Explore our boutique properties, inspect real-time room categories, amenities, and nightly rates, and send direct reservation inquiries — powered straight from thrumble.hotel ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${montserrat.variable}`}>
      <body className="font-sans bg-[#F7F3EC] text-[#231F1B] antialiased selection:bg-[#9A6B42]/20 selection:text-[#231F1B]">
        {children}
      </body>
    </html>
  );
}
