// Event configuration from environment variables
// These values can be customized in .env.local

export const eventConfig = {
  title: process.env.NEXT_PUBLIC_EVENT_TITLE || "Lễ Kỷ Niệm",
  fullTitle: process.env.NEXT_PUBLIC_EVENT_FULL_TITLE || "CLB Sinh Viên Yêu Thích Sách",
  date: process.env.NEXT_PUBLIC_EVENT_DATE || "21/12/2024",
  time: process.env.NEXT_PUBLIC_EVENT_TIME || "14:00",
  location: process.env.NEXT_PUBLIC_EVENT_LOCATION || "Hội trường A (HTA), Trường ĐH Kỹ thuật - Công nghệ Cần Thơ",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "bookclubctut@gmail.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  slogan: process.env.NEXT_PUBLIC_EVENT_SLOGAN || "Sách là đam mê",
};
