import delegatesJson from "./delegates102026.json";

export interface Delegate {
  id: number;
  slug: string;
  aliases: string[];
  salutation: string; // Thầy ThS. | Cô ThS. | Kỹ Sư | Đồng chí
  fullName: string;
  position: string;
  role?: string;
  gender?: "male" | "female";
}

export interface AgendaItem {
  time: string;
  title: string;
  description: string;
  detail: string;
  speaker?: string;
  icon?: string;
}

export interface Event102026Config {
  slug: string;
  title: string;
  subTitle: string;
  fullTitle: string;
  occasion: string;
  organization: string;
  school: string;
  date: string;
  dateFormatted: string;
  dayOfWeek: string;
  time: string;
  timeFormatted: string;
  location: string;
  room: string;
  address: string;
  slogan: string;
  contactEmail: string;
  contactPhone: string;
  agenda: AgendaItem[];
  otherGuests: {
    category: string;
    members: string[];
  }[];
}

export const delegates102026: Delegate[] = delegatesJson as Delegate[];

export const defaultVipDelegate: Delegate = {
  id: 0,
  slug: "dai-bieu",
  aliases: ["all", "vip", "khach-moi", "guest"],
  salutation: "Quý Đại biểu",
  fullName: "Quý Thầy Cô & Đại Biểu Khách Mời",
  position: "Đại biểu khách quý tham dự chương trình Họp mặt CLB Sách",
  role: "Đại biểu khách quý",
};

export const event102026Config: Event102026Config = {
  slug: "102026",
  title: "Họp Mặt Tổng Kết & Chào Đón Tân Thành Viên",
  subTitle: "Chào mừng Ngày Phụ nữ Việt Nam 20/10",
  fullTitle:
    "HỌP MẶT TỔNG KẾT HOẠT ĐỘNG NĂM HỌC 2025–2026, CHÀO ĐÓN TÂN THÀNH VIÊN NĂM HỌC 2026–2027 VÀ CHÀO MỪNG NGÀY PHỤ NỮ VIỆT NAM 20/10",
  occasion:
    "Kỷ niệm 96 năm Ngày thành lập Hội Liên hiệp Phụ nữ Việt Nam (20/10/1930 – 20/10/2026)",
  organization: "CLB Sinh viên Yêu thích Sách - BOOKS CTUT",
  school: "Trường Đại học Kỹ thuật - Công nghệ Cần Thơ",
  date: "19/10/2026",
  dateFormatted: "Thứ Hai, ngày 19 tháng 10 năm 2026",
  dayOfWeek: "Thứ Hai",
  time: "18:00",
  timeFormatted: "18h00, Thứ Hai, ngày 19 tháng 10 năm 2026",
  location: "Hội trường Trường Đại học Kỹ thuật - Công nghệ Cần Thơ",
  room: "Hội trường A (HTA)",
  address: "Số 256 Nguyễn Văn Cừ, Phường An Hòa, Quận Ninh Kiều, TP. Cần Thơ",
  slogan: "Kết nối đam mê – Lan tỏa tri thức – Tôn vinh phái đẹp",
  contactEmail: "bookclubctut@gmail.com",
  contactPhone: "0900.000.000",
  agenda: [
    {
      time: "18h00 - 18h15",
      title: "Đón tiếp Khách mời & Đại biểu",
      description: "Ban Tổ chức đón tiếp và hướng dẫn quý Đại biểu, quý Thầy Cô vào vị trí danh dự.",
      detail:
        "Bộ phận Âm thanh phát nhạc sôi động tạo không khí hân hoan cho chương trình. Đúng 18h15 – nhận tín hiệu từ BTC, chương trình chính thức khai mạc.",
      speaker: "Ban Tổ chức & Ban Lễ tân",
      icon: "Users",
    },
    {
      time: "18h15 - 18h30",
      title: "Văn nghệ mở màn",
      description: "Các tiết mục văn nghệ đặc sắc chào mừng do chính các bạn thành viên CLB biểu diễn.",
      detail:
        "Chùm 3 tiết mục văn nghệ trẻ trung, truyền cảm hứng nhằm mang đến bầu không khí tươi vui, gắn kết trước khi bước vào các nội dung trọng tâm.",
      speaker: "Đội Văn nghệ CLB Sách",
      icon: "Music",
    },
    {
      time: "18h30 - 18h40",
      title: "Tuyên bố lý do & Giới thiệu Đại biểu",
      description: "MC tuyên bố lý do buổi họp mặt và trân trọng giới thiệu quý Thầy Cô, quý Đại biểu tham dự.",
      detail:
        "Nhìn lại chặng đường năm học 2025–2026, chào đón tân thành viên 2026–2027 và tri ân phái đẹp nhân dịp kỷ niệm 96 năm Ngày thành lập Hội LHPN Việt Nam (20/10/1930 – 20/10/2026).",
      speaker: "Ban Tổ chức & MC",
      icon: "Mic",
    },
    {
      time: "18h40 - 19h00",
      title: "Chiếu Video Giới thiệu CLB & Dấu ấn nổi bật",
      description: "Cùng nhìn lại những dấu ấn đáng nhớ và hành trình trưởng thành của CLB Sinh viên Yêu thích Sách.",
      detail:
        "Thước phim ghi lại các hoạt động phát triển văn hóa đọc, chuỗi tọa đàm, ngày hội sách, workshop kỹ năng và những giải thưởng tự hào trong năm học vừa qua.",
      speaker: "Bộ phận Kỹ thuật & Truyền thông",
      icon: "Film",
    },
    {
      time: "19h00 - 19h15",
      title: "Phát biểu Ý kiến Chỉ đạo & Tiếp thu Định hướng",
      description: "Phát biểu chỉ đạo từ Đoàn Trường và phát biểu tiếp thu từ Ban Chủ nhiệm CLB.",
      detail:
        "Thầy ThS. Nguyễn Hoàng Viện – Bí thư Đoàn Trường phát biểu ý kiến chỉ đạo định hướng hoạt động CLB trong giai đoạn mới. Đ/c Nguyễn Hoàng Kha – Phó Chủ nhiệm CLB đại diện phát biểu tiếp thu.",
      speaker: "ThS. Nguyễn Hoàng Viện & Đ/c Nguyễn Hoàng Kha",
      icon: "Award",
    },
    {
      time: "19h15 - 19h20",
      title: "Phát biểu Cảm nghĩ của Tân thành viên",
      description: "Đại diện tân thành viên năm học 2026–2027 chia sẻ tâm tư, kỳ vọng khi gia nhập mái nhà BOOKS CTUT.",
      detail:
        "Những chia sẻ mộc mạc, xúc động và quyết tâm cùng nhau gắn kết, rèn luyện và lan tỏa văn hóa đọc đến sinh viên toàn trường.",
      speaker: "Đại diện Tân thành viên",
      icon: "Sparkles",
    },
    {
      time: "19h20 - 19h25",
      title: "Báo cáo Tổng kết Hoạt động Năm học 2025–2026",
      description: "Báo cáo những thành tích nổi bật và công bố phương hướng phát triển năm học 2026–2027.",
      detail:
        "Đ/c Nguyễn Tấn Phát – Phó Chủ nhiệm CLB trình bày tóm tắt kết quả hoạt động, phân tích bài học kinh nghiệm và các mục tiêu trọng tâm trong năm học mới.",
      speaker: "Đ/c Nguyễn Tấn Phát (Phó Chủ nhiệm CLB)",
      icon: "BookOpen",
    },
    {
      time: "19h25 - 20h00",
      title: "Tri ân Quý Thầy Cô & Minigame 'Giải Ô Chữ'",
      description: "Trao quà tri ân quý Thầy Cô và chương trình trò chơi giải ô chữ sôi động, hấp dẫn.",
      detail:
        "Ban Chủ nhiệm trân trọng gửi trao quà lưu niệm tri ân quý Thầy Cô đồng hành. Tiếp theo là trò chơi 13 câu hỏi hàng ngang đầy kịch tính để chinh phục từ khóa bí mật gồm 13 chữ cái.",
      speaker: "Ban Chủ nhiệm CLB & MC",
      icon: "Gift",
    },
    {
      time: "20h00 - 20h10",
      title: "Trao thưởng Minigame",
      description: "Vinh danh và trao tặng những phần quà ý nghĩa cho các bạn sinh viên xuất sắc giải đúng từ khóa.",
      detail:
        "Trao quà thưởng cho các cá nhân và đội chơi có câu trả lời chính xác, nhanh nhạy nhất trong phần Giải ô chữ.",
      speaker: "Đại biểu & Ban Tổ chức",
      icon: "Trophy",
    },
    {
      time: "20h10 - 20h20",
      title: "Chụp ảnh Lưu niệm",
      description: "Quý Đại biểu, quý Thầy Cô cùng Ban Chủ nhiệm và toàn thể thành viên chụp ảnh lưu niệm trên sân khấu.",
      detail:
        "Ghi lại những khoảnh khắc đẹp nhất của buổi họp mặt đầu năm, thắt chặt tình đoàn kết của đại gia đình BookClub CTUT.",
      speaker: "Toàn thể Đại biểu & Thành viên",
      icon: "Camera",
    },
    {
      time: "20h20 - 20h25",
      title: "Bế mạc Chương trình & Điểm danh",
      description: "MC gửi lời cảm ơn tri ân chân thành, chúc sức khỏe và chính thức khép lại buổi họp mặt.",
      detail:
        "Thay mặt Ban Tổ chức kính chúc quý Đại biểu, quý Thầy Cô và toàn thể sinh viên nhiều sức khỏe, hạnh phúc; chúc CLB tiếp tục bay cao, tỏa sáng trong năm học 2026–2027.",
      speaker: "MC & Ban Tổ chức",
      icon: "HeartHandshake",
    },
  ],
  otherGuests: [
    {
      category: "Đại biểu Đoàn Thanh niên - Hội Sinh viên Trường",
      members: [
        "ThS. Nguyễn Hoàng Viện – Bí thư Đoàn Trường",
        "ThS. Nguyễn Phúc Huy – Chủ tịch Hội Sinh viên Trường",
        "ThS. Châu Miêu Thanh – Phó Chủ tịch Thường trực Hội Sinh viên Trường",
        "Ks. Huỳnh Nhật Đấu – Cố vấn Công tác Hội và phong trào Sinh viên",
        "Đ/c Nguyễn Hoàng Kha – Phó Chủ nhiệm CLB SV Yêu thích Sách",
      ],
    },
    {
      category: "Văn phòng Hội Sinh viên Trường",
      members: [
        "Đ/c Nguyễn Quang Vinh – Chánh Văn phòng Hội Sinh viên Trường",
        "Đ/c Đỗ Trung Hậu – Phó Chánh Văn phòng Hội Sinh viên Trường",
        "Đ/c Ngô Công Minh – Phó Chánh Văn phòng Hội Sinh viên Trường",
      ],
    },
    {
      category: "Ban Chủ nhiệm Câu lạc bộ",
      members: [
        "Đ/c Nguyễn Tấn Phát – Phó Chủ nhiệm CLB",
        "Đ/c Nguyễn Thành Đạt – Phó Chủ nhiệm CLB",
        "Đ/c Nguyễn Ngọc Yến – UV BCN CLB",
        "Đ/c Nguyễn Ngọc Bảo Nhi – UV BCN CLB",
        "Đ/c Nguyễn Văn Thịnh – UV BCN CLB",
        "Đ/c Trương Phạm Mai Hương – UV BCN CLB",
        "Đ/c Huỳnh Thanh Phong – UV BCN CLB",
      ],
    },
  ],
};

function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]/g, "");
}

export function findDelegate(slugOrQuery: string): Delegate | null {
  if (!slugOrQuery) return null;
  const query = slugOrQuery.trim().toLowerCase();

  // Direct slug match
  const bySlug = delegates102026.find(
    (d) => d.slug.toLowerCase() === query || d.aliases.some((a) => a.toLowerCase() === query)
  );
  if (bySlug) return bySlug;

  // By ID
  const num = parseInt(query, 10);
  if (!isNaN(num)) {
    const byId = delegates102026.find((d) => d.id === num);
    if (byId) return byId;
  }

  // Normalized search
  const normalizedQuery = normalizeString(query);
  const byNormalized = delegates102026.find((d) => {
    const normSlug = normalizeString(d.slug);
    const normName = normalizeString(d.fullName);
    return normSlug.includes(normalizedQuery) || normName.includes(normalizedQuery);
  });

  return byNormalized || null;
}
