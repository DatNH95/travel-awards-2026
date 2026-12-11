type Episode = { number: number; host: string; title: string; description: string; date: string; time?: string; driveId?: string; publishImmediately?: boolean; portrait?: boolean };

export const vietnamNowEpisodes: readonly Episode[] = [
  {
    "number": 1,
    "host": "Bữu Vi Vu",
    "title": "Chạm về nguyên sơ — Nơi thiên nhiên kết nối",
    "description": "Khám phá một Đà Nẵng nguyên sơ qua nhịp sống làng chài Mân Thái, hệ sinh thái rừng biển Sơn Trà và cảnh quan Ngũ Hành Sơn.",
    "date": "2026-12-10",
    "time": "19:00",
    "driveId": "14L3nxFidexxr2Aesfs_3lz5qpFwbWR1v",
    "publishImmediately": true,
    "portrait": true
  },
  {
    "number": 2,
    "host": "Le Pa Da x Lê Vân Anh",
    "title": "Chạm về bản sắc — Nơi làng nghề kể chuyện",
    "description": "Từ rừng dừa nước, làng rau hữu cơ đến bữa cơm đồng quê, tập phim kể về nếp sống và những giá trị người dân xứ Quảng gìn giữ mỗi ngày.",
    "date": "2026-12-17"
  },
  {
    "number": 3,
    "host": "Quỳnh Tít",
    "title": "Chạm về vị giác — Một hành trình, muôn vị xứ Quảng",
    "description": "Theo chân Quỳnh Tít khám phá hương vị Đà Nẵng và Hội An, từ tô mì Quảng, ly cà phê truyền thống đến những món ăn gắn với phố cổ.",
    "date": "2026-12-24",
    "driveId": "1VTm9k7Vt-Kgyp1Wb0bYRW7h0c2vGBQqt"
  }
];
