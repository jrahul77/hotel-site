"use client";

import { useState } from "react";
import Link from "next/link";
import { Wifi, Wind, Tv, Bath, Lock, Sun, ArrowRight, Receipt } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const rooms: any[] = erp.rooms || [];
  const taxes: any[] = erp.tax_settings || [];
  const [selectedType, setSelectedType] = useState("ALL");

  const roomTypes = ["ALL", ...Array.from(new Set(rooms.map((r) => String(r.Type || "Room"))))];
  const filtered = selectedType === "ALL" ? rooms : rooms.filter((r) => String(r.Type) === selectedType);

  const amenityList = (r: any) => [
    r.AC ? { label: "Climate AC", icon: Wind } : null,
    r.Internet ? { label: "Fiber Wi-Fi", icon: Wifi } : null,
    r.Balcony ? { label: "Balcony", icon: Sun } : null,
    r.Bathtub ? { label: "Bathtub", icon: Bath } : null,
    r.TV ? { label: "Smart TV", icon: Tv } : null,
    r.Locker ? { label: "Safe Locker", icon: Lock } : null,
  ].filter(Boolean) as { label: string; icon: any }[];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {roomTypes.map((tp) => (
            <button
              key={tp}
              onClick={() => setSelectedType(tp)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                selectedType === tp
                  ? "bg-stone-900 text-white border-stone-900"
                  : "bg-white text-stone-700 border-stone-300 hover:bg-stone-100"
              }`}
            >
              {tp}
            </button>
          ))}
        </div>

        {taxes.length > 0 && (
          <div className="inline-flex items-center gap-2 text-xs text-stone-600 bg-white border border-stone-200 px-3.5 py-2 rounded-xl">
            <Receipt className="w-4 h-4 text-amber-700" />
            <span>
              Applicable Tax: {taxes.map((t) => `${t.Name} (${t.Parcent}%)`).join(" · ")}
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((room) => (
          <div key={room.id} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-stone-100 text-stone-800">
                  Room {room.RoomNo} · {room.Floor}
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  String(room.Status || "Available").toLowerCase().includes("avail")
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-800 border border-amber-200"
                }`}>
                  {room.Status || "Available"}
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900">{room.Type}</h3>
              {room.AdditionalFeatures && (
                <p className="text-sm text-stone-600 mt-1.5">{room.AdditionalFeatures}</p>
              )}

              <div className="flex flex-wrap gap-2 mt-4">
                {amenityList(room).map((am, idx) => {
                  const Icon = am.icon;
                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200 text-stone-700"
                    >
                      <Icon className="w-3.5 h-3.5 text-amber-700" />
                      {am.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase text-stone-400 font-semibold">Direct Nightly Rate</div>
                <div className="text-2xl font-extrabold text-stone-900">
                  ₹{Number(room.Price || 0).toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-stone-500"> / night</span>
                </div>
              </div>
              <Link
                href={`/contact?type=room_reservation&subject=${encodeURIComponent(`Reservation Inquiry: ${room.Type} (Room ${room.RoomNo})`)}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition"
              >
                Reserve Stay <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
