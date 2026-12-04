import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#231F1B]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Editorial Page Header */}
        <section className="bg-[#F7F3EC] border-b border-[#DDD4C6] py-20 lg:py-28">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42] mb-4">
              Our Heritage &mdash; {cms.site_name}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#231F1B] leading-[1.12]">
              {cms.about_title}
            </h1>
            <p className="text-base sm:text-lg text-[#6A6156] font-light mt-5 leading-relaxed max-w-2xl mx-auto">
              {cms.about_subtitle}
            </p>
          </div>
        </section>

        {/* Story, Stats & Philosophy */}
        <section className="py-24 lg:py-28 bg-[#FCFBF8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42]">
                Our Story
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1B]">
                Crafted Around Warmth &amp; <span className="italic">Quiet Precision</span>
              </h2>
              <p className="text-[#6A6156] font-light leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#DDD4C6] bg-[#F7F3EC] divide-x divide-y sm:divide-y-0 divide-[#DDD4C6] mt-8 rounded-[2px]">
                {(cms.stats_json || []).map((s, idx) => (
                  <div key={idx} className="p-5 text-center">
                    <div className="font-serif text-2xl sm:text-3xl font-normal text-[#231F1B]">
                      {s.value}
                      {s.suffix && <span className="text-[#9A6B42]">{s.suffix}</span>}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#6A6156] mt-1.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F7F3EC] border border-[#DDD4C6] rounded-[2px] p-8">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-3">
                  01 &mdash; Our Mission
                </div>
                <p className="font-serif italic text-lg text-[#231F1B] leading-relaxed">
                  {cms.mission}
                </p>
              </div>
              <div className="bg-[#F7F3EC] border border-[#DDD4C6] rounded-[2px] p-8">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-3">
                  02 &mdash; Our Vision
                </div>
                <p className="font-serif italic text-lg text-[#231F1B] leading-relaxed">
                  {cms.vision}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-24 lg:py-28 bg-[#EFE8DC] border-y border-[#DDD4C6]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
              <div className="max-w-2xl mb-14">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-3">
                  Guiding Principles
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1B]">
                  Core Values We Live By
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-[#FCFBF8] border border-[#DDD4C6] border-t-2 border-t-[#9A6B42] rounded-[2px] p-8"
                  >
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-3">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-serif text-xl font-normal text-[#231F1B]">{v.title}</h3>
                    <p className="text-sm text-[#6A6156] font-light mt-3 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-24 lg:py-32 bg-[#F7F3EC]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
              <div className="max-w-2xl mb-14">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-3">
                  Stewardship
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1B]">
                  Meet Our Leadership Team
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FCFBF8] border border-[#DDD4C6] rounded-[2px] p-8"
                  >
                    <div className="w-12 h-12 rounded-full border border-[#9A6B42]/50 bg-[#EFE8DC] flex items-center justify-center font-serif text-sm tracking-[0.1em] text-[#231F1B] mb-6">
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-serif text-xl font-normal text-[#231F1B]">
                      {member.name}
                    </h3>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#9A6B42] mt-1.5">
                      {member.role}
                    </div>
                    <p className="text-sm text-[#6A6156] font-light mt-4 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[2px] bg-[#231F1B] hover:bg-[#38312A] text-[#FCFBF8] text-[11px] uppercase tracking-[0.22em] font-medium transition"
                >
                  Connect With Our Team
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
