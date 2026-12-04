import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#231F1B]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#F7F3EC] border-b border-[#DDD4C6] py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B42] mb-4">
              Legal &amp; Privacy Governance
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#231F1B]">
              Privacy Policy
            </h1>
            <p className="text-xs uppercase tracking-[0.2em] text-[#6A6156] mt-4">
              {cms.site_name} &middot; Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="bg-[#FCFBF8] rounded-[2px] border border-[#DDD4C6] p-8 sm:p-14">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
