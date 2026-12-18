import { event102026Config } from "@/data/event102026";
import { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://bookclub.io.vn";

export const metadata: Metadata = {
  title: `${event102026Config.title} | ${event102026Config.organization}`,
  description: `Thiệp mời ${event102026Config.fullTitle} - ${event102026Config.timeFormatted} tại ${event102026Config.location}`,
  openGraph: {
    title: `${event102026Config.title} - ${event102026Config.organization}`,
    description: `Thiệp mời ${event102026Config.fullTitle} - ${event102026Config.timeFormatted}`,
    type: "website",
    url: `${baseUrl}/events/102026`,
    siteName: event102026Config.organization,
    images: [
      {
        url: `${baseUrl}/events/102026/og-image.png?v=20261019`,
        width: 1200,
        height: 630,
        alt: event102026Config.fullTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${event102026Config.title} - ${event102026Config.organization}`,
    description: `Thiệp mời ${event102026Config.fullTitle} - ${event102026Config.timeFormatted}`,
    images: [`${baseUrl}/events/102026/og-image.png?v=20261019`],
  },
};

export default function Event102026Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
