"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "#", label: "Giới thiệu" },
  { href: "#", label: "Hoạt động" },
];

const ctaItem = { href: "/gioithieusach26", label: "Giới thiệu sách 26" };

type HomeHeaderProps = {
  title: string;
};

export default function HomeHeader({ title }: HomeHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-[10px] top-0 z-30 rounded-b-[24px] border border-white/70 bg-white/86 shadow-[0_8px_28px_rgba(15,23,42,0.12)] backdrop-blur-xl">
      <div className="flex min-h-16 items-center justify-between gap-2 px-3 py-2 md:px-8 md:py-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-[9px]"
          aria-label="BookClub CTUT"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#3949AB]/10 bg-white p-[5px] shadow-[0_6px_16px_rgba(15,23,42,0.1)]">
            <Image
              src="/logo-bookclub.png"
              alt="BookClub Logo"
              width={44}
              height={44}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="grid min-w-0 text-left">
            <span className="text-sm font-semibold leading-none text-gray-900 md:hidden">
              BookClub CTUT
            </span>
            <span className="hidden truncate text-sm font-semibold tracking-wide text-gray-800 md:block">
              {title}
            </span>
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Điều hướng chính">
          <ul className="flex items-center gap-2 text-sm">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-full px-4 font-semibold text-gray-600 transition-colors hover:bg-[#3949AB]/5 hover:text-[#3949AB]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={ctaItem.href}
                className="inline-flex min-h-10 items-center rounded-full bg-[#3949AB] px-5 font-semibold text-white shadow-sm transition-colors hover:bg-[#283593]"
              >
                {ctaItem.label}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/80 bg-white/92 text-gray-700 shadow-sm backdrop-blur-sm transition-colors hover:bg-white md:hidden"
          aria-label={isOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-home-menu"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="mobile-home-menu"
        className={`absolute left-0 right-0 top-full z-20 mx-2 mt-2 rounded-2xl border border-white/75 bg-white/90 p-2 shadow-xl shadow-gray-900/10 backdrop-blur-xl md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
        aria-label="Điều hướng mobile"
      >
        <ul className="grid gap-1">
          {[...navItems, ctaItem].map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={
                  item.href === ctaItem.href
                    ? "flex rounded-xl bg-[#3949AB] px-4 py-3 font-semibold text-white"
                    : "flex rounded-xl px-4 py-3 font-medium text-gray-600 hover:bg-gray-50"
                }
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
