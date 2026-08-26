"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "#", label: "Trang chủ" },
  { href: "#", label: "Giới thiệu" },
  { href: "#", label: "Hoạt động" },
  { href: "/gioithieusach26", label: "Giới thiệu sách 26", featured: true },
];

type HomeHeaderProps = {
  title: string;
};

export default function HomeHeader({ title }: HomeHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative border-b border-gray-100">
      <div className="flex items-center justify-between px-5 py-4 md:px-6 md:py-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="BookClub CTUT"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo-bookclub.png"
            alt="BookClub Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="hidden truncate text-sm font-medium tracking-wide text-gray-800 md:block">
            {title}
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Điều hướng chính">
          <ul className="flex items-center gap-6 text-sm text-gray-500">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={
                    item.featured
                      ? "font-medium text-[#3949AB] transition-colors hover:text-[#283593]"
                      : "transition-colors hover:text-[#3949AB]"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-50 md:hidden"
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
        className={`absolute left-0 right-0 top-full z-20 border-b border-gray-100 bg-white px-5 py-3 shadow-xl shadow-gray-900/5 md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
        aria-label="Điều hướng mobile"
      >
        <ul className="grid gap-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={
                  item.featured
                    ? "flex rounded-xl bg-[#3949AB]/5 px-4 py-3 font-semibold text-[#3949AB]"
                    : "flex rounded-xl px-4 py-3 text-gray-600 hover:bg-gray-50"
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
