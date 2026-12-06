"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(
    APP_CONFIG.inquiryTypes[0]?.value || "general"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    const qType = searchParams.get("type");
    const qSubject = searchParams.get("subject");
    if (qType) setInquiryType(qType);
    if (qSubject) setSubject(qSubject);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const cleanMetadata: Record<string, string> = {};
    for (const [k, v] of Object.entries(extra)) {
      if (v.trim()) cleanMetadata[k] = v.trim();
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          inquiry_type: inquiryType,
          subject,
          message,
          metadata: Object.keys(cleanMetadata).length > 0 ? cleanMetadata : undefined,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setResult({
          type: "success",
          message:
            json.message ||
            "Your message has been delivered to our Laravel ERP Admin Panel!",
          ref: json.data?.reference_code,
        });
        setName("");
        setEmail("");
        setPhone("");
        setOrganization("");
        setSubject("");
        setMessage("");
        setExtra({});
      } else {
        setResult({
          type: "error",
          message:
            json.message ||
            "Please check your form details or verify the Laravel backend server is running.",
        });
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while sending inquiry to the ERP backend.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-[2px] border border-[#DDD4C6] bg-[#F7F3EC]/60 px-4 py-3 text-sm text-[#231F1B] placeholder:text-[#6A6156]/60 focus:outline-none focus:border-[#9A6B42] focus:bg-[#FCFBF8] transition";
  const labelClass =
    "block text-[10px] uppercase tracking-[0.22em] text-[#6A6156] mb-2";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FCFBF8] rounded-[2px] border border-[#DDD4C6] p-7 sm:p-10 space-y-6"
    >
      <div className="border-b border-[#DDD4C6] pb-5">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42] mb-2">
          Direct Correspondence
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#231F1B]">
          Send Us an Inquiry
        </h2>
        <p className="text-sm text-[#6A6156] font-light mt-1.5">
          Every submission is logged immediately in the {APP_CONFIG.brand} Laravel Admin Panel under Contact Inquiries.
        </p>
      </div>

      {result && (
        <div
          className={`rounded-[2px] p-4 border flex items-start gap-3 text-sm ${
            result.type === "success"
              ? "bg-[#F3F6F1] border-[#4C664E]/35 text-[#2C3E2E]"
              : "bg-[#FBF3F1] border-[#A65446]/35 text-[#6E2D22]"
          }`}
        >
          {result.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#4C664E] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-[#A65446] shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-medium">{result.message}</div>
            {result.ref && (
              <div className="text-xs mt-1.5 font-mono bg-[#FCFBF8] inline-block px-2.5 py-1 rounded-[2px] border border-[#DDD4C6] text-[#231F1B]">
                Reference ID: {result.ref}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (805) 555-0148"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Organization / Affiliation</label>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company, family, or institute name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <label className={labelClass}>Inquiry Category</label>
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className={inputClass}
          >
            {APP_CONFIG.inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {APP_CONFIG.extraFields.map((field) => (
          <div key={field.key}>
            <label className={labelClass}>{field.label}</label>
            <input
              type="text"
              value={extra[field.key] || ""}
              onChange={(e) =>
                setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label className={labelClass}>Subject *</label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can our concierge assist you?"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Message *</label>
        <textarea
          required
          rows={5}
          minLength={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share relevant details, preferred dates, or bespoke requests..."
          className={inputClass}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-[2px] bg-[#231F1B] hover:bg-[#38312A] text-[#FCFBF8] text-[11px] uppercase tracking-[0.22em] font-medium transition disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Submitting to ERP...
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" /> Submit Inquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
