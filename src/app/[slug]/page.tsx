import InvitationCard from "@/components/InvitationCard";
import { eventConfig } from "@/lib/config";
import prisma from "@/lib/db";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guest = await prisma.guest.findUnique({
    where: { slug },
  });

  if (!guest) {
    return {
      title: "Không tìm thấy thiệp | BookClub CTUT",
    };
  }

  return {
    title: `Thiệp mời - ${guest.fullName} | ${eventConfig.fullTitle}`,
    description: `Thiệp mời ${eventConfig.title} dành cho ${guest.fullName}`,
    openGraph: {
      title: `${eventConfig.title} - ${eventConfig.fullTitle}`,
      description: `Kính mời ${guest.fullName} đến dự ${eventConfig.title}`,
      type: "website",
    },
  };
}

export default async function GuestPage({ params }: PageProps) {
  const { slug } = await params;

  const guest = await prisma.guest.findUnique({
    where: { slug },
  });

  if (!guest) {
    notFound();
  }

  // Mark as opened if first time
  if (!guest.isOpened) {
    await prisma.guest.update({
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
