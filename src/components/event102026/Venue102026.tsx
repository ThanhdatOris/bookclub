"use client";

import { event102026Config } from "@/data/event102026";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink, Image as ImageIcon, Map, MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ViewMode = "image" | "map";

// Google Maps embed URL for CTUT (256 Nguyễn Văn Cừ, Cần Thơ)
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d552.8834470739159!2d105.76790139634893!3d10.047190524549935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0880f08006ffb%3A0x9a745510330faf4e!2zVHLGsOG7nW5nIMSQ4bqhaSBo4buNYyBL4bu5IHRodeG6rXQgLSBDw7RuZyBuZ2jhu4cgQ-G6p24gVGjGoQ!5e1!3m2!1svi!2s!4v1766044159075!5m2!1svi!2s";

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=10.047190524549935,105.76790139634893&destination_place_id=ChIJ-2_wCJCIDjER2K8fMxBnlJo";

export default function Venue102026() {
  const [viewMode, setViewMode] = useState<ViewMode>("image");
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(event102026Config.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full max-w-sm md:max-w-lg mx-auto space-y-4">
      {/* Main venue card */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-indigo-100/80">
        {/* Toggle tabs */}
        <div className="flex bg-slate-100 p-1.5 m-3 rounded-xl border border-gray-100">
          <button
            onClick={() => setViewMode("image")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-300 ${
              viewMode === "image"
                ? "bg-white text-[#1A237E] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Hình ảnh địa điểm
          </button>
          <button
            onClick={() => setViewMode("map")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-300 ${
              viewMode === "map"
                ? "bg-white text-[#1A237E] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            Bản đồ Google Maps
          </button>
        </div>

        {/* Image/Map container */}
        <div className="relative aspect-[2.2/1] overflow-hidden bg-gray-100">
          <AnimatePresence mode="wait">
            {viewMode === "image" ? (
              <motion.div
                key="image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src="/venue.jpg"
                  alt="Hội trường Trường ĐH Kỹ thuật - Công nghệ Cần Thơ"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 512px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white text-xs md:text-sm font-medium drop-shadow-md">
                    {event102026Config.location}
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="map"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <iframe
                  src={MAPS_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bản đồ địa điểm tổ chức"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Details Content */}
        <div className="p-4 md:p-5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-indigo-50 text-[#3949AB] rounded-xl shrink-0 mt-0.5">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm md:text-base">
                {event102026Config.location}
              </h4>
              <p className="text-xs text-indigo-700 font-medium mt-0.5">
                {event102026Config.room}
              </p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed text-balance">
                {event102026Config.address}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
            <button
              onClick={handleCopyAddress}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Đã chép địa chỉ</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao chép địa chỉ</span>
                </>
              )}
            </button>

            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#1A237E] to-[#3949AB] text-white text-xs font-semibold hover:shadow-md transition-all"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Chỉ đường</span>
              <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
