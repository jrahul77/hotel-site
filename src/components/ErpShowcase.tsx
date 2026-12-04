"use client";

import { useState } from "react";
import Link from "next/link";
import { Wifi, Wind, Tv, Bath, Lock, Sun, ArrowRight, Receipt } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const rooms: any[] = erp.rooms || [];
  const taxes: any[] = erp.tax_settings || [];
  const [selectedType, setSelectedType] = useState("ALL");

  const roomTypes = ["ALL", ...Array.from(new Set(rooms.map((r) => String(r.Type || "Room"))))];
  const filtered =
    selectedType === "ALL" ? rooms : rooms.filter((r) => String(r.Type) === selectedType);

  const amenityList = (r: any) =>
    [
      r.AC ? { label: "Climate AC", icon: Wind } : null,
      r.Internet ? { label: "Fiber Wi-Fi", icon: Wifi } : null,
      r.Balcony ? { label: "Balcony", icon: Sun } : null,
      r.Bathtub ? { label: "Bathtub", icon: Bath } : null,
      r.TV ? { label: "Smart TV", icon: Tv } : null,
      r.Locker ? { label: "Safe Locker", icon: Lock } : null,
    ].filter(Boolean) as { label: string; icon: any }[];

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#DDD4C6] pb-5">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {roomTypes.map((tp) => {
            const active = selectedType === tp;
            return (
              <button
                key={tp}
                type="button"
                onClick={() => setSelectedType(tp)}
                className={`relative pb-2 text-[11px] uppercase tracking-[0.2em] transition cursor-pointer ${
                  active
                    ? "text-[#231F1B] font-medium"
                    : "text-[#6A6156] hover:text-[#231F1B]"
                }`}
              >
                {tp === "ALL" ? "All Residences" : tp}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9A6B42]" />
                )}
              </button>
            );
          })}
        </div>

        {taxes.length > 0 && (
          <div className="inline-flex items-center gap-2.5 text-xs text-[#6A6156] bg-[#F7F3EC] border border-[#DDD4C6] px-4 py-2 rounded-[2px]">
            <Receipt className="w-3.5 h-3.5 text-[#9A6B42] shrink-0" />
            <span className="font-light">
              Applicable Tax: {taxes.map((t) => `${t.Name} (${t.Parcent}%)`).join(" · ")}
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((room) => {
          const isAvailable = String(room.Status || "Available")
            .toLowerCase()
            .includes("avail");

          return (
            <article
              key={room.id}
              className="group bg-[#F7F3EC] border border-[#DDD4C6] hover:border-[#9A6B42]/60 rounded-[2px] p-7 sm:p-9 transition flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DDD4C6]/80 mb-6">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B42]">
                    Suite {room.RoomNo} &mdash; {room.Floor}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-[2px] border ${
                      isAvailable
                        ? "bg-[#FCFBF8] text-[#4C664E] border-[#4C664E]/30"
                        : "bg-[#EFE8DC] text-[#9A6B42] border-[#9A6B42]/40"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isAvailable ? "bg-[#4C664E]" : "bg-[#9A6B42]"
                      }`}
                    />
                    {room.Status || "Available"}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-[#231F1B] leading-snug">
                  {room.Type}
                </h3>

                {room.AdditionalFeatures && (
                  <p className="text-sm text-[#6A6156] font-light mt-2.5 leading-relaxed">
                    {room.AdditionalFeatures}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-6">
                  {amenityList(room).map((am, idx) => {
                    const Icon = am.icon;
                    return (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.06em] px-3 py-1.5 rounded-[2px] bg-[#FCFBF8] border border-[#DDD4C6] text-[#6A6156]"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#9A6B42]" />
                        {am.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-[#DDD4C6] flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#6A6156]">
                    Direct Nightly Tariff
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-normal text-[#9A6B42] mt-1">
                    ₹{Number(room.Price || 0).toLocaleString("en-IN")}
                    <span className="font-sans text-xs font-light text-[#6A6156] ml-1.5">
                      / night
                    </span>
                  </div>
                </div>
                <Link
                  href={`/contact?type=room_reservation&subject=${encodeURIComponent(
                    `Reservation Inquiry: ${room.Type} (Room ${room.RoomNo})`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#231F1B] hover:bg-[#38312A] text-[#FCFBF8] text-[11px] uppercase tracking-[0.2em] font-medium transition"
                >
                  Reserve Stay
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
