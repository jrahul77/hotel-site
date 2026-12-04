import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

function renderEditorialHeadline(title: string) {
  const ampIndex = title.indexOf("&");
  if (ampIndex === -1) return title;
  const before = title.slice(0, ampIndex).trimEnd();
  const after = title.slice(ampIndex + 1).trimStart();
  return (
    <>
      {before}{" "}
      <span className="italic font-normal text-[#9A6B42]">&amp;</span>{" "}
      <span className="italic font-normal">{after}</span>
    </>
  );
}

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#231F1B]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Grand Centered Quiet-Luxury Editorial Hero */}
        <section className="relative bg-[#F7F3EC] pt-24 pb-20 lg:pt-32 lg:pb-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              {cms.hero_badge && (
                <div className="inline-flex items-center justify-center gap-4">
                  <span className="hidden sm:block w-10 h-px bg-[#9A6B42]/60" />
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42] font-medium">
                    {cms.hero_badge}
                  </span>
                  <span className="hidden sm:block w-10 h-px bg-[#9A6B42]/60" />
                </div>
              )}

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] leading-[1.12] text-[#231F1B]">
                {renderEditorialHeadline(cms.hero_title)}
              </h1>

              <p className="text-base sm:text-lg text-[#6A6156] font-light max-w-2xl mx-auto leading-relaxed">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[2px] bg-[#231F1B] hover:bg-[#38312A] text-[#FCFBF8] text-[11px] uppercase tracking-[0.22em] font-medium transition"
                >
                  {cms.hero_cta_text || "Reserve Your Stay"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-[2px] border border-[#231F1B]/30 hover:border-[#9A6B42] text-[#231F1B] hover:text-[#9A6B42] bg-transparent text-[11px] uppercase tracking-[0.22em] font-medium transition"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-[#6A6156]">
                <span>Laravel ERP Connected</span>
                <span className="text-[#DDD4C6]" aria-hidden="true">
                  &bull;
                </span>
                <span>Admin-Editable CMS</span>
                <span className="text-[#DDD4C6]" aria-hidden="true">
                  &bull;
                </span>
                <span>Direct Concierge Inbox</span>
              </div>
            </div>

            {cms.hero_image_url ? (
              <div className="mt-14 max-w-5xl mx-auto p-2.5 bg-[#FCFBF8] border border-[#DDD4C6] rounded-[2px]">
                <img
                  src={cms.hero_image_url}
                  alt={cms.site_name}
                  className="w-full h-64 sm:h-80 lg:h-[420px] object-cover rounded-[1px]"
                />
              </div>
            ) : null}

            {/* Estate Snapshot Horizontal Hairline-Divided 4-Column Bar */}
            <div className="mt-16 lg:mt-20 bg-[#FCFBF8] border border-[#DDD4C6] rounded-[2px]">
              <div className="px-6 sm:px-8 py-4 border-b border-[#DDD4C6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42]">
                    Estate Snapshot
                  </span>
                  <span className="text-[#DDD4C6]" aria-hidden="true">
                    |
                  </span>
                  <span className="font-serif text-sm italic text-[#6A6156]">
                    {cms.site_name}
                  </span>
                </div>
                <div className="flex items-center gap-5 text-[11px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-2 text-[#6A6156]">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        connected ? "bg-[#4C664E]" : "bg-[#9A6B42]/70"
                      }`}
                    />
                    {connected ? "Live ERP" : "Preview"}
                  </span>
                  <a
                    href={`${apiBaseUrl}/website-cms`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9A6B42] hover:text-[#231F1B] border-b border-[#9A6B42]/40 pb-0.5 transition"
                  >
                    Edit CMS
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#DDD4C6]">
                {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                  <div key={idx} className="px-6 sm:px-8 py-7 sm:py-8 text-center">
                    <div className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1B] tracking-tight">
                      {st.value}
                      {st.suffix && (
                        <span className="text-[#9A6B42] font-light">{st.suffix}</span>
                      )}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#6A6156] mt-2.5">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Luxury Concierge Modules Grid */}
        <section className="py-24 lg:py-32 bg-[#F7F3EC] border-t border-[#DDD4C6]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl mb-16">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-4">
                The Estate &amp; Concierge
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#231F1B] leading-[1.18]">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-[#6A6156] font-light mt-4 leading-relaxed max-w-2xl">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-[#FCFBF8] border border-[#DDD4C6] hover:border-[#9A6B42]/60 rounded-[2px] p-8 sm:p-9 transition flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#DDD4C6]/70">
                      <span className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42] font-medium">
                        {String(idx + 1).padStart(2, "0")} &mdash;
                      </span>
                      {feat.badge && (
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#6A6156]">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#231F1B] leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#6A6156] font-light mt-3 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section
          id="erp-showcase"
          className="py-24 lg:py-32 bg-[#FCFBF8] border-y border-[#DDD4C6]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-3xl">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-4">
                  Live Property Inventory
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#231F1B] leading-[1.18]">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#6A6156] font-light mt-4 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#6A6156] shrink-0">
                Live Feed:{" "}
                <code className="font-mono normal-case tracking-normal text-xs bg-[#F7F3EC] border border-[#DDD4C6] px-2.5 py-1 rounded-[2px] text-[#231F1B]">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Unhurried 4-Column "The Guest Journey" on Warm Sand */}
        <section className="py-24 lg:py-32 bg-[#EFE8DC] border-b border-[#DDD4C6]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-4">
                The Guest Journey
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1B]">
                Unhurried Hospitality, <span className="italic">From First Inquiry</span>
              </h2>
              <p className="text-sm sm:text-base text-[#6A6156] font-light mt-4 leading-relaxed">
                Every stage connects effortlessly between this storefront and our {cms.site_name} estate operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div key={ws.step} className="pt-6 border-t border-[#9A6B42]">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42]">
                    Step {ws.step}
                  </div>
                  <h3 className="font-serif text-xl font-normal text-[#231F1B] mt-3 leading-snug">
                    {ws.title}
                  </h3>
                  <p className="text-sm text-[#6A6156] font-light mt-3 leading-relaxed">
                    {ws.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Intimate Deep Espresso Guestbook Section */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-24 lg:py-32 bg-[#231F1B] text-[#F7F3EC]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
              <div className="max-w-2xl mb-16">
                <div className="text-[11px] uppercase tracking-[0.24em] text-[#C89B6E] mb-4">
                  The Guestbook
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#FCFBF8] leading-[1.18]">
                  Reflections From <span className="italic text-[#EFE8DC]">Our Guests</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                {cms.testimonials_json.map((t, idx) => (
                  <blockquote
                    key={idx}
                    className="border-t border-[#DDD4C6]/20 pt-8 flex flex-col justify-between gap-8"
                  >
                    <div className="space-y-5">
                      <div className="flex gap-1.5 text-[#C89B6E]">
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-[#C89B6E]" />
                        ))}
                      </div>
                      <p className="font-serif italic text-lg text-[#EFE8DC] leading-relaxed font-normal">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-5 border-t border-[#DDD4C6]/15">
                      <div className="text-sm font-medium tracking-[0.04em] text-[#FCFBF8]">
                        {t.name}
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.18em] text-[#B7AEA2] mt-1">
                        {t.role} &middot; {t.organization}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Minimalist Editorial FAQ Accordion */}
        <section className="py-24 lg:py-32 bg-[#F7F3EC]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="text-center mb-14">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-4">
                Guest Information
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1B]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-[#6A6156] font-light mt-3">
                Details curated and maintained directly via our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Understated Warm Sand Double-Framed Reservation Salon CTA */}
        <section className="pb-24 lg:pb-32 pt-4 bg-[#F7F3EC]">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="bg-[#EFE8DC] p-3.5 sm:p-5 border border-[#DDD4C6] rounded-[2px]">
              <div className="border border-[#9A6B42]/40 px-6 py-14 sm:px-14 sm:py-20 text-center space-y-6">
                <div className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42]">
                  Private Reservations Salon
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#231F1B] leading-[1.18] max-w-2xl mx-auto">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-sm sm:text-base text-[#6A6156] font-light max-w-xl mx-auto leading-relaxed">
                  {cms.cta_banner_subtitle}
                </p>
                <div className="pt-3">
                  <Link
                    href={cms.cta_banner_button_link || "/contact"}
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[2px] bg-[#231F1B] hover:bg-[#38312A] text-[#FCFBF8] text-[11px] uppercase tracking-[0.22em] font-medium transition"
                  >
                    {cms.cta_banner_button_text || "Contact Reservations"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
