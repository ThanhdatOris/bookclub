import InvitationCard from "@/components/sinhnhat8/InvitationCard";
import { eventConfig } from "@/lib/config";
import prisma from "@/lib/db";
import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "102026") {
    return {
      title: "Họp mặt Tổng kết & Chào đón tân thành viên 10/2026 | BookClub CTUT",
    };
  }
  const guest = await prisma.guestSN8.findUnique({
    where: { slug },
  });

  if (!guest) {
    return {
      title: "Không tìm thấy thiệp | BookClub CTUT",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://bookclub.io.vn";
  
  const description = guest.salutation 
    ? `Thiệp mời ${eventConfig.title} dành cho ${guest.salutation} ${guest.fullName}`
    : `Thiệp mời ${eventConfig.title} dành cho ${guest.fullName}`;

  return {
    title: `Thiệp mời - ${guest.fullName} | ${eventConfig.fullTitle}`,
    description,
    openGraph: {
      title: `${eventConfig.title} - ${eventConfig.fullTitle}`,
      description,
      type: "website",
      url: `${baseUrl}/events/sinhnhat8/${slug}`,
      siteName: eventConfig.fullTitle,
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: eventConfig.fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${eventConfig.title} - ${eventConfig.fullTitle}`,
      description,
      images: [`${baseUrl}/og-image.png`],
    },
  };
}

export default async function GuestPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "102026") {
    redirect("/events/102026");
  }

  const guest = await prisma.guestSN8.findUnique({
    where: { slug },
  });

  if (!guest) {
    notFound();
  }

  // Mark as opened if first time
  if (!guest.isOpened) {
    await prisma.guestSN8.update({
      where: { slug },
      data: { isOpened: true },
    });
  }

  return (
    <InvitationCard
      salutation={guest.salutation}
      guestName={guest.fullName}
      guestPosition={guest.position}
      studentId={guest.studentId}
      slug={guest.slug}
      isConfirmed={guest.confirmed}
    />
  );
}
