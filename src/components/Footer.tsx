import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#1B1815] text-[#DDD4C6] border-t border-[#DDD4C6]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
        <div className="lg:col-span-4 space-y-5">
          <div>
            <div className="font-serif text-2xl font-normal tracking-[0.04em] text-[#FCFBF8]">
              {cms.site_name}
            </div>
            <div className="w-10 h-px bg-[#9A6B42] mt-3" />
          </div>
          <p className="text-sm text-[#B7AEA2] leading-relaxed font-light max-w-sm">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#C89B6E] hover:text-[#FCFBF8] border-b border-[#9A6B42]/50 pb-1 transition"
          >
            Manage Content in Laravel CMS
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A6B42] mb-6">
            Navigation
          </h4>
          <ul className="space-y-3.5 text-sm font-light text-[#DDD4C6]/85">
            <li>
              <Link href="/" className="hover:text-[#FCFBF8] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-[#FCFBF8] transition">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#FCFBF8] transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FCFBF8] transition">
                Contact &amp; Inquiries
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FCFBF8] transition"
              >
                ERP Admin Portal ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A6B42] mb-6">
            Governance
          </h4>
          <ul className="space-y-3.5 text-sm font-light text-[#DDD4C6]/85">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#FCFBF8] transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#FCFBF8] transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FCFBF8] transition">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A6B42] mb-6">
            Reservations &amp; Concierge
          </h4>
          <ul className="space-y-4 text-sm font-light text-[#B7AEA2]">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 text-[#9A6B42] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-[#FCFBF8] transition break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 text-[#9A6B42] shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-[#9A6B42] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-0.5 text-[#9A6B42] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#DDD4C6]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.12em] text-[#8B8175]">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel ERP Backend.
          </div>
          <div className="flex items-center gap-6 uppercase tracking-[0.18em]">
            <Link href="/privacy-policy" className="hover:text-[#EFE8DC] transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#EFE8DC] transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
