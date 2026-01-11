"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

interface Wish {
  id: number;
  fullName: string;
  wishes: string;
  position: string | null;
}

export default function WishesMarquee() {
  const [wishes, setWishes] = useState<Wish[]>([]);

  useEffect(() => {
    fetch("/api/sinhnhat8/wishes")
      .then((res) => res.json())
      .then((data) => {
        if (data.wishes) {
          setWishes(data.wishes);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  if (wishes.length === 0) return null;

  // Duplicate list to ensure seamless loop if list is short
  const displayWishes = wishes.length < 5 ? [...wishes, ...wishes, ...wishes] : [...wishes, ...wishes];

  return (
    <div className="w-full py-10 overflow-hidden relative">
       {/* Section Title */}
       <div className="text-center mb-8 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-2">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#8C9EFF]/60" />
            <h3 className="text-[#8C9EFF] text-sm md:text-base font-serif italic tracking-wide">
            Lời chúc từ các thành viên
            </h3>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#8C9EFF]/60" />
        </div>
      </div>

      {/* Fadient Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#3a3370] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#3a3370] to-transparent z-10 pointer-events-none" />

      <div className="flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: Math.max(20, displayWishes.length * 4), // Dynamic speed
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
          className="flex gap-6 pl-6"
        >
          {displayWishes.map((wish, index) => (
            <div
              key={`${wish.id}-${index}`}
              className="w-[300px] md:w-[350px] flex-shrink-0 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl relative group hover:bg-white/10 transition-colors"
            >
              <Quote className="absolute top-4 right-4 w-6 h-6 text-[#8C9EFF]/20" />
              
              <div className="mb-4">
                <p className="text-white/90 text-sm md:text-base leading-relaxed line-clamp-4 italic font-serif">
                  "{wish.wishes}"
                </p>
              </div>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3949AB] to-[#5C6BC0] flex items-center justify-center text-xs text-white font-bold">
                  {wish.fullName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">
                    {wish.fullName}
                  </p>
                  {wish.position && (
                    <p className="text-white/50 text-xs truncate">
                      {wish.position}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
