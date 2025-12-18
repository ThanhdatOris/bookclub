import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slug, confirmed, wishes } = body;

    if (!slug) {
      return NextResponse.json(
        { error: "Slug is required" },
        { status: 400 }
      );
    }

    const guest = await prisma.guestSN8.update({
      where: { slug },
      data: {
        confirmed: Boolean(confirmed),
        wishes: wishes || null,
      },
    });

    return NextResponse.json({ success: true, guest });
  } catch (error) {
    console.error("RSVP Error:", error);
    return NextResponse.json(
      { error: "Failed to update RSVP" },
      { status: 500 }
    );
  }
}
