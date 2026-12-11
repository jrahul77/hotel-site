"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F3EC]/95 backdrop-blur-md border-b border-[#DDD4C6]">
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#231F1B] text-[#EFE8DC] text-[11px] tracking-[0.14em] py-2.5 px-4 text-center">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-light">{cms.announcement_bar}</span>
            <Link
              href="/contact"
              className="uppercase tracking-[0.2em] text-[#C89B6E] border-b border-[#C89B6E]/60 pb-0.5 hover:text-[#FCFBF8] hover:border-[#FCFBF8] transition"
            >
              Inquire Now
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-xl sm:text-2xl font-medium tracking-[0.04em] text-[#231F1B] group-hover:text-[#9A6B42] transition">
            {cms.logo_text || cms.site_name}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#6A6156] hidden sm:block max-w-[260px] truncate mt-0.5">
            {cms.tagline}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[11px] uppercase tracking-[0.22em] transition ${
                  active
                    ? "text-[#231F1B] font-medium"
                    : "text-[#6A6156] hover:text-[#231F1B]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#9A6B42]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3.5">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6A6156] px-2.5 py-1.5 border border-[#DDD4C6] bg-[#FCFBF8] rounded-[2px]"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                connected ? "bg-[#5C7A5E] animate-pulse" : "bg-[#9A6B42]/60"
              }`}
            />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href="https://hotel.themestacker.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#231F1B] hover:text-[#9A6B42] px-3.5 py-2.5 border border-[#DDD4C6] hover:border-[#9A6B42] bg-transparent rounded-[2px] transition"
          >
            ERP Admin
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-5 py-2.5 bg-[#231F1B] hover:bg-[#38312A] text-[#FCFBF8] text-[11px] uppercase tracking-[0.2em] font-medium rounded-[2px] transition"
          >
            {cms.hero_cta_text || "Reserve Stay"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="lg:hidden p-2 text-[#231F1B] hover:text-[#9A6B42] border border-[#DDD4C6] rounded-[2px] transition"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#DDD4C6] bg-[#FCFBF8] px-6 py-6 space-y-4">
          <div className="flex flex-col divide-y divide-[#DDD4C6]/70">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`py-3.5 text-[11px] uppercase tracking-[0.22em] transition ${
                    active ? "text-[#9A6B42] font-medium" : "text-[#231F1B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-3 flex flex-col gap-3">
            <a
              href="https://hotel.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-3 text-[11px] uppercase tracking-[0.2em] border border-[#DDD4C6] text-[#231F1B] rounded-[2px]"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href={cms.hero_cta_link || "/contact"}
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-3 bg-[#231F1B] text-[#FCFBF8] text-[11px] uppercase tracking-[0.2em] rounded-[2px]"
            >
              {cms.hero_cta_text || "Reserve Stay"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
