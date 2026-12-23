import content from "../docs/quang-tri-context.md";
export const { sections, slides, events, sources } = content;
export const places = [
  [
    "thanh-co",
    "Thành Cổ Quảng Trị",
    "1972",
    "Di tích",
    [6, 1],
    [5, 3],
    [5, 5],
    [3, 3],
  ],
  [
    "hien-luong",
    "Cầu Hiền Lương – Sông Bến Hải",
    "1954",
    "Di tích",
    [6, 2],
    [5, 1],
  ],
  ["vinh-moc", "Địa đạo Vịnh Mốc", "", "Di tích", [6, 3]],
  ["ta-con", "Sân bay Tà Cơn – Khe Sanh", "1968", "Di tích", [6, 6], [5, 2]],
  ["thach-han", "Sông Thạch Hãn", "1972", "Tri ân", [5, 4]],
  [
    "truong-son",
    "Nghĩa trang liệt sĩ quốc gia Trường Sơn",
    "",
    "Tri ân",
    [6, 4],
  ],
  ["duong-9", "Nghĩa trang liệt sĩ quốc gia Đường 9", "", "Tri ân", [6, 5]],
  ["ai-tu", "Dinh chúa Nguyễn tại Ái Tử", "1558", "Di tích", [3, 2]],
  ...["cua-tung", "con-co", "khe-sanh"].map((id, i) => [
    id,
    sections[9].blocks[i + 1 + (i > 0)].heading,
    "",
    "Thiên nhiên",
    [9, i + 1 + (i > 0)],
  ]),
  ["van-hoa", "Lễ hội A Riêu Ping", "", "Văn hóa", [8, 3]],
  ["hoa-binh", "Lễ hội Vì Hòa bình", "2024", "Văn hóa", [11, 1]],
].map(([id, title, year, topic, ...refs]) => ({
  id,
  title,
  year,
  topic,
  refs,
}));
export const featured = [places[0], places[1], places[3]];
export const chapters = [
  [
    "song",
    "Miền đất của lịch sử và tình người",
    "Giữa dải đất miền Trung đầy nắng và gió, mỗi dòng sông, mỗi ngọn núi đều lưu giữ những câu chuyện lịch sử.",
    1,
    2,
  ],
  [
    "cham",
    "Dấu chân lịch sử",
    "Từ dấu tích văn hóa Chăm Pa đến dinh trấn Ái Tử và những lớp tường thành thời Nguyễn.",
    3,
  ],
  [
    "nguoi",
    "Những người con Quảng Trị",
    "Có những thanh niên dành tuổi xuân để mở đường, tải đạn và cứu thương. Có những thầy cô vẫn duy trì lớp học giữa những năm tháng khó khăn nhất.",
    7,
  ],
  [
    "le-hoi",
    "Hồn quê Quảng Trị",
    "Nghệ thuật cồng chiêng, nghề dệt thổ cẩm và những làn điệu dân ca gắn kết các cộng đồng nơi đây.",
    8,
  ],
  [
    "cua-tung",
    "Giữa đại ngàn và biển cả",
    "Từ bờ cát Cửa Tùng ra đảo Cồn Cỏ, rồi ngược về phía tây đến những đồi cà phê Khe Sanh.",
    9,
  ],
  [
    "am-thuc",
    "Hương vị quê nhà",
    "Sợi cháo bột cá lóc, lá bánh ướt Phương Lang và vị ngọt của bún hến Mai Xá gợi nhớ những miền quê Quảng Trị.",
    10,
  ],
  [
    "giao-duc",
    "Những người gieo chữ",
    "Từ những lớp học đơn sơ trong thời chiến đến những ngôi trường khang trang hôm nay là hành trình bền bỉ của biết bao thế hệ nhà giáo.",
    12,
  ],
  [
    "hoa-binh",
    "Điểm hẹn hòa bình",
    "Năm 2024, bến thả hoa ở bờ bắc sông Thạch Hãn được chọn cho chương trình “Ước nguyện hòa bình”.",
    11,
  ],
  [
    "hoi-sinh",
    "Quảng Trị vươn mình",
    "Từ ngày 1/7/2025, tỉnh Quảng Trị mới chính thức đi vào hoạt động trên cơ sở hợp nhất tỉnh Quảng Bình và tỉnh Quảng Trị.",
    13,
    14,
  ],
];
export const slideData = [
  ["quang-tri-hero", "Đất lửa anh hùng – Khát vọng hòa bình."],
  ["song", chapters[0][2]],
  [
    "song",
    "Sông Thạch Hãn, Bến Hải và Vĩnh Định gắn với ký ức chiến tranh và đời sống làng quê Quảng Trị trước ngày 1/7/2025.",
  ],
  ["cham", "Tượng đá, giếng cổ và di chỉ khảo cổ còn lưu dấu văn hóa Chăm Pa."],
  [
    "ai-tu",
    "Năm 1558, Nguyễn Hoàng đặt dinh tại Ái Tử. Ái Tử, Trà Bát và Dinh Cát gắn với quá trình dựng nghiệp của các chúa Nguyễn.",
  ],
  ["1809", ""],
  [
    "hien-luong",
    "Sau Hiệp định Genève tháng 7/1954, giới tuyến quân sự tạm thời chạy dọc một phần sông Bến Hải. Nhiều gia đình phải sống xa cách.",
  ],
  [
    "thanh-co",
    "Sau thắng lợi ngày 1/5/1972, cuộc chiến đấu bảo vệ thị xã và Thành Cổ diễn ra từ 28/6 đến 16/9/1972.",
  ],
  [
    "thach-han",
    "Những chuyến vượt sông từng đưa người và vật tư vào chiến trường. Hôm nay, mỗi ngọn hoa đăng là một lời tri ân.",
  ],
  [
    "vinh-moc",
    "Từ địa đạo Vịnh Mốc, sân bay Tà Cơn đến hai nghĩa trang liệt sĩ quốc gia Trường Sơn và Đường 9, mỗi địa danh là một câu chuyện.",
  ],
  ...chapters.slice(2).map(([id, , intro]) => [id, intro]),
  ["ket", "Tri ân quá khứ – Trân trọng hiện tại – Kiến tạo tương lai."],
];
export const number = (n) => String(n).padStart(2, "0");
export const normalize = (s) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replaceAll("đ", "d")
    .trim();
