import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thiệp Mời | CLB Sinh viên yêu thích sách - CTUT",
  description:
    "Thiệp mời điện tử Lễ Kỷ Niệm CLB Sinh viên yêu thích sách - ĐH Kỹ thuật Công nghệ Cần Thơ",
  keywords: ["BookClub", "CTUT", "Thiệp mời", "CLB Sách", "Cần Thơ"],
  authors: [{ name: "BookClub CTUT" }],
  icons: {
    icon: "/logo-bookclub.png",
    shortcut: "/logo-bookclub.png",
    apple: "/logo-bookclub.png",
  },
  openGraph: {
    title: "Thiệp Mời | CLB Sinh viên yêu thích sách",
    description: "Thiệp mời điện tử Lễ Kỷ Niệm CLB",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
