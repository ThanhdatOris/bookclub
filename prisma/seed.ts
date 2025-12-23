import prisma from "../src/lib/db";

const guests = [
  {
    slug: "test-guest",
    fullName: "Nguyễn Văn A",
    studentId: "2211001",
    position: "Thành Viên CLB",
  },
  {
    slug: "nphuy",
    salutation: "Thầy ThS.",
    fullName: "Nguyễn Phúc Huy",
    studentId: null,
    position: "Chủ tịch HSV Trường",
  },
  {
    slug: "hndau",
    salutation: "Đồng chí",
    fullName: "Huỳnh Nhật Đấu",
    studentId: null,
    position: "Phó chủ tịch HSV Khóa IV, Trưởng Ban cố vấn CLB",
  },
  {
    slug: "mytiendethuong",
    salutation: "Đồng chí",
    fullName: "Mai Thị Mỹ Tiên",
    studentId: "CNTP2211061",
    position: "Thủ Quỹ, Ủy Viên CLB", // Will display studentId instead if null
  },
  {
    slug: "ntloc",
    salutation: "Đồng chí",
    fullName: "Ngô Tấn Lộc",
    studentId: "QLCN2211021",
    position: "Chủ Nhiệm CLB",
  },
  {
    slug: "lvlinh",
    salutation: "Đồng chí",
    fullName: "Lê Vi Linh",
    studentId: null, // External guest without studentId
    position: "Phó Chủ Nhiệm CLB",
  },
  {
    slug: "ntphat",
    salutation: "Đồng chí",
    fullName: "Nguyễn Tấn Phát",
    studentId: null,
    position: "Phó Chủ Nhiệm CLB",
  },
  {
    slug: "ntdat",
    salutation: "Đồng chí",
    fullName: "Nguyễn Thành Đạt",
    studentId: "HTTT2211003",
    position: "Phó Chủ Nhiệm CLB",
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  for (const guest of guests) {
    await prisma.guestSN8.upsert({
      where: { slug: guest.slug },
      update: {
        salutation: guest.salutation,
        fullName: guest.fullName,
        studentId: guest.studentId,
        position: guest.position,
      },
      create: guest,
    });
    console.log(`  ✓ Created/updated guest: ${guest.fullName}`);
  }

  console.log("✅ Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
