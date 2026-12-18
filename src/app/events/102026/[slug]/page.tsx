import InvitationCard102026 from "@/components/event102026/InvitationCard102026";
import { defaultVipDelegate, event102026Config, findDelegate } from "@/data/event102026";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const delegate = findDelegate(slug) || {
    ...defaultVipDelegate,
    fullName: decodeURIComponent(slug).replace(/-/g, " "),
  };

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://bookclub.io.vn";
  const salutationStr = delegate.salutation ? `${delegate.salutation} ` : "";
  const title = `Thiệp mời - ${salutationStr}${delegate.fullName} | ${event102026Config.title}`;
  const description = `Trân trọng kính mời ${salutationStr}${delegate.fullName} tham dự ${event102026Config.fullTitle} vào lúc ${event102026Config.timeFormatted} tại ${event102026Config.location}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${baseUrl}/events/102026/${slug}`,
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
      title,
      description,
      images: [`${baseUrl}/events/102026/og-image.png?v=20261019`],
    },
  };
}

export default async function DelegateInvitationPage({ params }: PageProps) {
  const { slug } = await params;
  const delegate = findDelegate(slug) || {
    id: 99,
    slug,
    aliases: [slug],
    salutation: "Quý Đại biểu",
    fullName: decodeURIComponent(slug).replace(/-/g, " "),
    position: "Khách mời danh dự tham dự chương trình Họp mặt CLB Sách",
  };

  return <InvitationCard102026 delegate={delegate} />;
}
