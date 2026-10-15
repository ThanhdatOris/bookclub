export interface CrosswordRow {
  id: number;
  question: string;
  answerDisplay: string;
  answerRaw: string;
  letters: string[];
  startCol: number; // 0-based column index in a 15-column grid
  keyColIndex: number; // Always 5 (6th column)
  keyLetterIndex: number; // Index in the letters array that falls on keyColIndex
  keyLetter: string;
  topic: string;
}

export interface CrosswordGameConfig {
  title: string;
  subTitle: string;
  totalCols: number;
  keyColIndex: number;
  verticalKeyword: string;
  verticalKeywordRaw: string;
  verticalKeywordClue: string;
  rows: CrosswordRow[];
}

export function normalizeCrosswordAnswer(str: string): string {
  if (!str) return "";
  return str
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/Đ/g, "D")
    .replace(/[^A-Z]/g, "");
}

export const crossword102026Data: CrosswordGameConfig = {
  title: "Ô Chữ Bí Mật 20/10",
  subTitle: "Chương trình Họp mặt Chào mừng Ngày Phụ nữ Việt Nam 20/10",
  totalCols: 15,
  keyColIndex: 5,
  verticalKeyword: "PHỤ NỮ VIỆT NAM",
  verticalKeywordRaw: "PHUNUVIETNAM",
  verticalKeywordClue:
    "Từ khóa hàng dọc gồm 12 chữ cái – Chủ đề cao quý tôn vinh những người phụ nữ kiên cường, tài năng và giàu lòng nhân ái nhân dịp 20/10.",
  rows: [
    {
      id: 1,
      question:
        "Sợi trắng mềm mại, nước dùng ngọt thơm,\nThịt bò tái chín, đậm đà vấn vương.\nSáng ra nghi ngút khói sương,\nMón gì nổi tiếng bốn phương nước mình?",
      answerDisplay: "Phở bò",
      answerRaw: "PHOBO",
      letters: ["P", "H", "O", "B", "O"],
      startCol: 5,
      keyColIndex: 5,
      keyLetterIndex: 0,
      keyLetter: "P",
      topic: "Ẩm thực truyền thống",
    },
    {
      id: 2,
      question:
        "Điều gì chẳng phải món quà vật chất, nhưng người phụ nữ nào cũng xứng đáng có trong đời, không cầm được, chẳng thể mua bằng tiền, nhưng thiếu nó, cuộc sống khó vẹn tròn?",
      answerDisplay: "Hạnh phúc",
      answerRaw: "HANHPHUC",
      letters: ["H", "A", "N", "H", "P", "H", "U", "C"],
      startCol: 0,
      keyColIndex: 5,
      keyLetterIndex: 5,
      keyLetter: "H",
      topic: "Đời sống & Cảm xúc",
    },
    {
      id: 3,
      question:
        "Đâu là hòn đảo lớn nhất của Việt Nam và được mệnh danh là 'Đảo Ngọc', nằm trong vịnh Thái Lan nổi tiếng với ngành du lịch nghỉ dưỡng và các 'siêu quần thể'?",
      answerDisplay: "Phú Quốc",
      answerRaw: "PHUQUOC",
      letters: ["P", "H", "U", "Q", "U", "O", "C"],
      startCol: 3,
      keyColIndex: 5,
      keyLetterIndex: 2,
      keyLetter: "U",
      topic: "Địa lý Việt Nam",
    },
    {
      id: 4,
      question:
        "Người phụ nữ đầu tiên trong lịch sử Việt Nam xưng vương sau khi đánh đuổi thái thú Tô Định là ai?",
      answerDisplay: "Trưng Trắc",
      answerRaw: "TRUNGTRAC",
      letters: ["T", "R", "U", "N", "G", "T", "R", "A", "C"],
      startCol: 2,
      keyColIndex: 5,
      keyLetterIndex: 3,
      keyLetter: "N",
      topic: "Lịch sử anh hùng",
    },
    {
      id: 5,
      question:
        "Ai là người được mệnh danh là 'ông hoàng thơ tình' và được nhà phê bình Hoài Thanh ca ngợi là 'nhà thơ mới nhất trong các nhà thơ mới'?",
      answerDisplay: "Xuân Diệu",
      answerRaw: "XUANDIEU",
      letters: ["X", "U", "A", "N", "D", "I", "E", "U"],
      startCol: 4,
      keyColIndex: 5,
      keyLetterIndex: 1,
      keyLetter: "U",
      topic: "Văn học nghệ thuật",
    },
    {
      id: 6,
      question:
        "Điền từ còn thiếu vào câu sau: 'Vạn vật đều có ......., đó chính là nơi ánh sáng chiếu vào' (từ bài hát Anthem của Leonard Cohen)?",
      answerDisplay: "Vết nứt",
      answerRaw: "VETNUT",
      letters: ["V", "E", "T", "N", "U", "T"],
      startCol: 5,
      keyColIndex: 5,
      keyLetterIndex: 0,
      keyLetter: "V",
      topic: "Âm nhạc & Triết lý",
    },
    {
      id: 7,
      question:
        "Loại túi nào được khuyến khích sử dụng thay thế túi nilon để bảo vệ môi trường?",
      answerDisplay: "Túi vải",
      answerRaw: "TUIVAI",
      letters: ["T", "U", "I", "V", "A", "I"],
      startCol: 3,
      keyColIndex: 5,
      keyLetterIndex: 2,
      keyLetter: "I",
      topic: "Bảo vệ môi trường",
    },
    {
      id: 8,
      question:
        "Quê nội của Chủ Tịch Hồ Chí Minh ở làng nào thuộc tỉnh Nghệ An?",
      answerDisplay: "Làng Sen",
      answerRaw: "LANGSEN",
      letters: ["L", "A", "N", "G", "S", "E", "N"],
      startCol: 0,
      keyColIndex: 5,
      keyLetterIndex: 5,
      keyLetter: "E",
      topic: "Địa danh lịch sử",
    },
    {
      id: 9,
      question:
        "Nơi được xây dựng vào thế kỷ III TCN dưới thời An Dương Vương trên diện tích 50ha để làm kinh đô của nước Âu Lạc và tiếp tục được sử dụng làm kinh đô thời Ngô Quyền?",
      answerDisplay: "Thành Cổ Loa",
      answerRaw: "THANHCOLOA",
      letters: ["T", "H", "A", "N", "H", "C", "O", "L", "O", "A"],
      startCol: 5,
      keyColIndex: 5,
      keyLetterIndex: 0,
      keyLetter: "T",
      topic: "Di tích lịch sử",
    },
    {
      id: 10,
      question:
        "Bộ phận lãnh đạo của một tổ chức Đoàn ở mỗi cấp, thực hiện nhiệm vụ điều hành và triển khai hoạt động gọi là gì?",
      answerDisplay: "Ban chấp hành",
      answerRaw: "BANCHAPHANH",
      letters: ["B", "A", "N", "C", "H", "A", "P", "H", "A", "N", "H"],
      startCol: 3,
      keyColIndex: 5,
      keyLetterIndex: 2,
      keyLetter: "N",
      topic: "Công tác Đoàn - Hội",
    },
    {
      id: 11,
      question: "Sông gì vốn dĩ ồn ào? (Đố chữ dân gian)",
      answerDisplay: "Sông La",
      answerRaw: "SONGLA",
      letters: ["S", "O", "N", "G", "L", "A"],
      startCol: 0,
      keyColIndex: 5,
      keyLetterIndex: 5,
      keyLetter: "A",
      topic: "Đố vui ngôn ngữ",
    },
    {
      id: 12,
      question:
        "Điều gì giúp con người vượt qua nghịch cảnh, đối mặt với khó khăn mà không dễ dàng gục ngã?",
      answerDisplay: "Mạnh mẽ",
      answerRaw: "MANHME",
      letters: ["M", "A", "N", "H", "M", "E"],
      startCol: 1,
      keyColIndex: 5,
      keyLetterIndex: 4,
      keyLetter: "M",
      topic: "Kỹ năng & Tinh thần",
    },
  ],
};
