import prisma from "../src/lib/db";

const guests = [
  {
    "slug": "qhe1iu36",
    "salutation": "Thầy ThS.",
    "fullName": "Nguyễn Chí Hiếu",
    "studentId": null,
    "position": "Đảng Uỷ Viên Phụ trách Đoàn Hội, Trưởng phòng Công tác Chính trị Quản lý Sinh viên - Khởi nghiệp"
  },
  {
    "slug": "hfdgttzz",
    "salutation": "Thầy ThS.",
    "fullName": "Nguyễn Hoàng Viện",
    "studentId": null,
    "position": "UV BCH Thành đoàn TPCT, Thư Ký HĐ Trường, Bí Thư Đoàn Trường, P. Trưởng phòng Thanh tra Pháp chế và Phát triển Chiến lược"
  },
  {
    "slug": "lz3m1n7v",
    "salutation": "Thầy ThS.",
    "fullName": "Nguyễn Phúc Huy",
    "studentId": null,
    "position": "P. Bí thư đoàn trường, Chủ tịch HSV Trường"
  },
  {
    "slug": "pbzqcmhp",
    "salutation": "Cô ThS.",
    "fullName": "Châu Miêu Thanh",
    "studentId": null,
    "position": "P. Chủ tịch HSV Trường"
  },
  {
    "slug": "ojqf3197",
    "salutation": "Đồng chí",
    "fullName": "Ngô Đức Thắng",
    "studentId": null,
    "position": "P. Chủ tịch HSV Trường"
  },
  {
    "slug": "j892zyn5",
    "salutation": "Đồng chí",
    "fullName": "Nguyễn Quang Vinh",
    "studentId": null,
    "position": "UV Ban Thư ký HSV Trường, Chánh Văn phòng HSV Trường"
  },
  {
    "slug": "juf27wbh",
    "salutation": "Đồng chí",
    "fullName": "Chung Nguyễn Nghi",
    "studentId": null,
    "position": "UV Ban Thư ký HSV trường, P. Chánh văn phòng HSV Trường"
  },
  {
    "slug": "qlzi9cyy",
    "salutation": "Đồng chí",
    "fullName": "Nguyễn Hồng Thắng",
    "studentId": null,
    "position": "UV Ban Thư ký HSV trường, Chủ nhiệm CLB Sinh Viên 5 Tốt"
  },
  {
    "slug": "1fs14qq6",
    "salutation": "Đồng chí",
    "fullName": "Đỗ Trung Hậu",
    "studentId": null,
    "position": "UV Ban Kiểm tra, P. Chánh Văn phòng HSV Trường"
  },
  {
    "slug": "q1s2l982",
    "salutation": "Đồng chí",
    "fullName": "Nguyễn Đại Nghĩa",
    "studentId": null,
    "position": "P. Chánh Văn phòng HSV Trường"
  },
  {
    "slug": "ga9cwiv1",
    "salutation": "Đồng chí",
    "fullName": "Huỳnh Thiện Phúc",
    "studentId": null,
    "position": "P. Chánh Văn phòng HSV Trường"
  },
  {
    "slug": "0ca8igzk",
    "salutation": "Cô TS.",
    "fullName": "Huỳnh Thị Ngọc Mi",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Công nghệ Sinh - Hóa - Thực Phẩm"
  },
  {
    "slug": "l5vofxs8",
    "salutation": "Thầy ThS.",
    "fullName": "Huỳnh Văn Phú",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Điện - Điện tử - Viễn Thông"
  },
  {
    "slug": "hhe06dq7",
    "salutation": "Cô ThS.",
    "fullName": "Nguyễn Thị Thùy Dương",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Công Nghệ Thông Tin"
  },
  {
    "slug": "x82rqt44",
    "salutation": "Cô ThS.",
    "fullName": "Trần Hoàng Khánh Vy",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Kinh Tế - Quản Lý Công Nghiệp"
  },
  {
    "slug": "ewi1tbok",
    "salutation": "Cô ThS.",
    "fullName": "Lý Thị Tú Uyên",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Khoa Học -  Xã Hội"
  },
  {
    "slug": "eal1rak7",
    "salutation": "Cô ThS.",
    "fullName": "Trần Thị Phương",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Kỹ Thuật Xây Dựng"
  },
  {
    "slug": "lz0djzlv",
    "salutation": "Thầy ThS.",
    "fullName": "Cao Sang",
    "studentId": null,
    "position": "Liên chi trưởng Liên chi Khoa Kỹ Thuật Cơ Khí"
  },
  {
    "slug": "l0dk3ol0",
    "salutation": "Đại diện",
    "fullName": "Đội Tình Nguyện CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "plkkfpod",
    "salutation": "Đại diện",
    "fullName": "CLB Bolero CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "rugkaxhy",
    "salutation": "Đại diện",
    "fullName": "CLB Truyền Thông CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "gob9wee9",
    "salutation": "Đại diện",
    "fullName": "CLB Nhạc Cụ CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "rsptguxk",
    "salutation": "Đại diện",
    "fullName": "CLB Tiếng Anh CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "1ejw8n91",
    "salutation": "Đại diện",
    "fullName": "CLB Nhảy Hiện Đại",
    "studentId": null,
    "position": null
  },
  {
    "slug": "g2kkv2m5",
    "salutation": "Đại diện",
    "fullName": "CLB Vovinam",
    "studentId": null,
    "position": null
  },
  {
    "slug": "dpbnbqgb",
    "salutation": "Đại diện",
    "fullName": "CLB Sinh Viên 5 Tốt",
    "studentId": null,
    "position": null
  },
  {
    "slug": "0kb2avbo",
    "salutation": "Đại diện",
    "fullName": "CLB Nhật Ngữ CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "jv4qicc4",
    "salutation": "Đại diện",
    "fullName": "CLB Công Nghệ Thông Tin",
    "studentId": null,
    "position": null
  },
  {
    "slug": "f3zb4n2p",
    "salutation": "Đại diện",
    "fullName": "CLB Cầu Lông CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "8gtiqfs6",
    "salutation": "Đại diện",
    "fullName": "CLB Bóng Chuyền CTUT",
    "studentId": null,
    "position": null
  },
  {
    "slug": "qxmwq61g",
    "salutation": "Đại diện",
    "fullName": "CLB Bóng Đá",
    "studentId": null,
    "position": null
  },
  {
    "slug": "6qejgoho",
    "salutation": "Đại diện",
    "fullName": "Đội Khánh Tiết",
    "studentId": null,
    "position": null
  },
  {
    "slug": "utboznlp",
    "salutation": "Đồng chí",
    "fullName": "Phan Liên Hữu Tình",
    "studentId": null,
    "position": "UV BCH, Chánh Văn phòng Đoàn Trường"
  }
];

async function main() {
  console.log("🌱 Seeding guests from CSV...");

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
