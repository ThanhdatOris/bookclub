"use client";

import { motion } from "framer-motion";
import { Check, Loader2, Send, X } from "lucide-react";
import { useState } from "react";

interface RSVPFormProps {
  slug: string;
  isConfirmed: boolean;
}

export default function RSVPForm({ slug, isConfirmed }: RSVPFormProps) {
  const [confirmed, setConfirmed] = useState(isConfirmed);
  const [wishes, setWishes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    // Play click sound
    const audio = new Audio("/audio/button-click.mp3");
    audio.volume = 0.3;
    audio.play().catch(() => {});

    try {
      const response = await fetch("/api/sinhnhat8/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug,
          confirmed,
          wishes: wishes.trim() || null,
        }),
      });

      if (!response.ok) {
        throw new Error("Có lỗi xảy ra, vui lòng thử lại");
      }

      // Play success sound
      const successAudio = new Audio("/audio/success.mp3");
      successAudio.volume = 0.4;
      successAudio.play().catch(() => {});

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 bg-[#3949AB]/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-[#3949AB]" />
        </div>
        <h4 className="text-xl text-gray-800 mb-2">Cảm ơn bạn!</h4>
        <p className="text-gray-500">
          {confirmed
            ? "Chúng tôi rất vui được đón tiếp bạn tại sự kiện."
            : "Rất tiếc bạn không thể tham dự. Hẹn gặp lại lần sau!"}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Confirm toggle */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setConfirmed(true)}
          className={`flex-1 py-4 border-2 transition-all duration-300 flex items-center justify-center gap-2 ${
            confirmed
              ? "border-[#3949AB] bg-[#3949AB] text-white"
              : "border-gray-200 text-gray-400 hover:border-gray-300"
          }`}
        >
          <Check className="w-4 h-4" />
          <span className="text-sm tracking-wider uppercase font-medium">Tham dự</span>
        </button>
        <button
          onClick={() => setConfirmed(false)}
          className={`flex-1 py-4 border-2 transition-all duration-300 flex items-center justify-center gap-2 ${
            !confirmed
              ? "border-gray-600 bg-gray-600 text-white"
              : "border-gray-200 text-gray-400 hover:border-gray-300"
          }`}
        >
          <X className="w-4 h-4" />
          <span className="text-sm tracking-wider uppercase font-medium">Không thể</span>
        </button>
      </div>

      {/* Wishes textarea */}
      <div>
        <label className="block text-gray-500 text-xs tracking-wider uppercase mb-2">
          Lời chúc (không bắt buộc)
        </label>
        <textarea
          value={wishes}
          onChange={(e) => setWishes(e.target.value)}
          placeholder="Viết lời chúc của bạn đến CLB..."
          className="w-full p-4 bg-gray-50 border-2 border-gray-100 focus:border-[#3949AB]/50 focus:bg-white text-gray-800 placeholder-gray-300 resize-none transition-all outline-none"
          rows={4}
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}

      {/* Submit button */}
      <motion.button
        onClick={handleSubmit}
        disabled={isSubmitting}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full py-4 bg-[#3949AB] text-white hover:bg-[#283593] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="tracking-wider uppercase text-sm font-medium">Đang gửi...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span className="tracking-wider uppercase text-sm font-medium">Gửi phản hồi</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
