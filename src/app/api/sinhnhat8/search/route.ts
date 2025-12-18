import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const studentId = searchParams.get("studentId");

  if (!studentId || studentId.trim().length < 3) {
    return NextResponse.json(
      { error: "Mã sinh viên phải có ít nhất 3 ký tự" },
      { status: 400 }
    );
  }

  try {
    const guest = await prisma.guestSN8.findFirst({
      where: {
        studentId: {
          contains: studentId.trim(),
        },
      },
      select: {
        slug: true,
        fullName: true,
        studentId: true,
      },
    });

    if (!guest) {
      return NextResponse.json(
        { error: "Không tìm thấy thiệp mời với mã sinh viên này" },
        { status: 404 }
      );
    }

    return NextResponse.json({ guest });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Có lỗi xảy ra, vui lòng thử lại" },
      { status: 500 }
    );
  }
}
