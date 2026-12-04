import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#231F1B]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#F7F3EC] border-b border-[#DDD4C6] py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42] mb-4">
              Direct Concierge &amp; Reservations Desk
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#231F1B] leading-[1.14]">
              Contact {cms.site_name}
            </h1>
            <p className="text-base text-[#6A6156] font-light mt-4 max-w-2xl mx-auto leading-relaxed">
              Submit your inquiry below &mdash; it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FCFBF8] rounded-[2px] border border-[#DDD4C6] p-7 sm:p-9 space-y-6">
                <div className="border-b border-[#DDD4C6] pb-4">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-1.5">
                    At Your Service
                  </div>
                  <h2 className="font-serif text-2xl font-normal text-[#231F1B]">
                    Reach Us Directly
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Mail className="w-4 h-4 mt-1 shrink-0 text-[#9A6B42]" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#6A6156]">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="text-[#231F1B] hover:text-[#9A6B42] transition mt-0.5 inline-block break-all"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 mt-1 shrink-0 text-[#9A6B42]" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#6A6156]">
                        Telephone
                      </div>
                      <div className="text-[#231F1B] mt-0.5">{cms.contact_phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#9A6B42]" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#6A6156]">
                        Address
                      </div>
                      <div className="text-[#6A6156] font-light mt-0.5 leading-relaxed">
                        {cms.contact_address}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 mt-1 shrink-0 text-[#9A6B42]" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#6A6156]">
                        Operating Hours
                      </div>
                      <div className="text-[#6A6156] font-light mt-0.5">
                        {cms.business_hours}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#EFE8DC] rounded-[2px] border border-[#DDD4C6] p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#231F1B] font-medium">
                  <ShieldCheck className="w-4 h-4 text-[#9A6B42]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#6A6156] font-light leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#FCFBF8] border border-[#DDD4C6] px-1.5 py-0.5 rounded-[2px] font-mono text-[#231F1B]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="font-medium text-[#231F1B]">Contact Inquiries</strong>{" "}
                  inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#FCFBF8] rounded-[2px] border border-[#DDD4C6] p-10 text-sm text-[#6A6156] font-light">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
