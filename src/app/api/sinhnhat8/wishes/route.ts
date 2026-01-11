import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const wishes = await prisma.guestSN8.findMany({
      where: {
        wishes: { not: null },
      },
      select: {
        id: true,
        fullName: true,
        wishes: true,
        position: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    });

    // Filter out empty strings if any slipped through
    const validWishes = wishes.filter(
      (w) => w.wishes && w.wishes.trim().length > 0
    );

    return NextResponse.json({ wishes: validWishes });
  } catch (error) {
    console.error("Get Wishes Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch wishes" },
      { status: 500 }
    );
  }
}
