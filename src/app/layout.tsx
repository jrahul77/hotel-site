import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "thrumble.hotel — Luxury Hospitality, Boutique Stays & Property Management ERP",
  description: "Explore our properties, inspect real-time room categories, amenities, and nightly tariffs, and send direct reservation inquiries \u2014 powered straight from thrumble.hotel ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
