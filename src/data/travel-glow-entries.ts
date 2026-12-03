import { votingProfiles } from './voting-demo';

// Illustrative entries for the 30Plus preview.
const entries: Array<{ slug: string; title: string; author: string; likes: number; story: string; videoUrl?: `https://${string}` }> = [
  { slug: 'tuoi-30-giua-bien-troi-da-nang', title: 'Tuổi 30, tôi tìm lại mình giữa biển trời Đà Nẵng', author: 'Nguyễn Minh Anh', likes: 245, story: 'Tôi dành một buổi sáng đi bộ dọc biển Đà Nẵng. Nhìn thành phố thức dậy, tôi nhận ra đã lâu mình chưa thong thả ngắm một nơi mà không vội đi tiếp.\n\nTừ chuyến ấy, tôi luôn để trống một buổi trong lịch trình để làm điều mình thích lúc đó.' },
  { slug: 'khoanh-khac-ben-gia-dinh', title: 'Một chuyến đi, những khoảnh khắc rạng rỡ bên gia đình', author: 'Trần Hoàng Nam', likes: 186, story: 'Thay vì lên lịch kín, mỗi người trong gia đình chọn một nơi muốn ghé và thay phiên dẫn đường.\n\nKhoảnh khắc tôi nhớ nhất là lúc cả nhà ngồi nghỉ bên nhau, khi chẳng ai còn để ý đến giờ.' },
  { slug: 'di-de-kham-pha', title: 'Đi để khám phá, trở về để yêu thêm cuộc sống', author: 'Lê Thảo Vy', likes: 162, story: 'Tôi thử một tuyến đường mới và hỏi người địa phương về những chỗ họ thích. Những cuộc trò chuyện ngắn khiến chuyến đi có thêm nhiều điểm dừng bất ngờ.\n\nKhi về nhà, tôi bắt đầu nhìn khu phố mình sống bằng sự tò mò tương tự.' },
  { slug: 'lang-nghe-chinh-minh', title: 'Hành trình chậm lại và lắng nghe chính mình', author: 'Phạm Gia Huy', likes: 138, story: 'Tôi chọn ở lại lâu hơn dự định. Buổi sáng uống cà phê, buổi chiều đi bộ và ghi vài dòng về những gì mình nhìn thấy.\n\nChuyến đi giúp tôi nhận ra mình thích những lịch trình có đủ khoảng nghỉ để thay đổi ý định.' },
  { slug: 'chuyen-di-sau-tuoi-30', title: 'Sau tuổi 30, những chuyến đi vẫn luôn mới', author: 'Vũ Ngọc Hà', likes: 127, story: 'Lần này, tôi thử một hoạt động mình từng ngại vì sợ làm không tốt. Người bạn đi cùng động viên tôi bắt đầu bằng phần dễ nhất.\n\nĐiều đáng nhớ nhất là cảm giác vui khi tự mình thử được một việc mới.' },
  { slug: 'hanh-trinh-thanh-xuan', title: 'Thanh xuân là những hành trình mình cùng nhau viết tiếp', author: 'Đỗ Phương Linh', likes: 109, story: 'Nhóm bạn tôi đã lâu mới sắp xếp được một chuyến đi cùng nhau. Chúng tôi mang theo vài tấm ảnh cũ và kể lại những chuyến đi thời còn đi học.\n\nCuối hành trình, cả nhóm chọn một bức ảnh mới để gửi vào cuộc trò chuyện chung.' },
];

export const travelGlowEntries = entries.map((entry, index) => ({
  ...entry,
  image: votingProfiles[index].image,
  images: votingProfiles[index].gallery,
}));

export type TravelGlowEntry = (typeof travelGlowEntries)[number];
