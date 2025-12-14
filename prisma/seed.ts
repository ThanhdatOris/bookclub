import prisma from "../src/lib/db";

const guests = [
  {
    slug: "test-guest",
    fullName: "Nguyễn Văn A",
    studentId: "2211001",
    position: "Thành viên CLB K8",
  },
  {
    slug: "k5-tran-thi-b",
    fullName: "Trần Thị B",
    studentId: "2111002",
    position: "Cựu Chủ nhiệm K5",
  },
  {
    slug: "k8-le-van-c",
    fullName: "Lê Văn C",
    studentId: "2411003",
    position: null, // Will display studentId instead
  },
  {
    slug: "k6-pham-thi-d",
    fullName: "Phạm Thị D",
    studentId: "2011004",
    position: "Cựu Phó Chủ nhiệm K6",
  },
  {
    slug: "k7-hoang-van-e",
    fullName: "Hoàng Văn E",
    studentId: null, // External guest without studentId
    position: "Đại diện Đoàn trường",
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  for (const guest of guests) {
    await prisma.guest.upsert({
      where: { slug: guest.slug },
      update: {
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
