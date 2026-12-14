import { votingProfiles } from './voting-demo';

// Illustrative entries for the 30Plus preview.
type EntryPreview = { slug: string; title: string; author: string; likes: number; story: string; videoUrl?: `https://${string}` };

const entries: EntryPreview[] = [
  { slug: 'tuoi-30-giua-bien-troi-da-nang', title: 'Tuổi 30, tôi tìm lại mình giữa biển trời Đà Nẵng', author: 'Nguyễn Minh Anh', likes: 245, story: 'Tôi dành một buổi sáng đi bộ dọc biển Đà Nẵng. Nhìn thành phố thức dậy, tôi nhận ra đã lâu mình chưa thong thả ngắm một nơi mà không vội đi tiếp.\n\nTừ chuyến ấy, tôi luôn để trống một buổi trong lịch trình để làm điều mình thích lúc đó.' },
  { slug: 'khoanh-khac-ben-gia-dinh', title: 'Một chuyến đi, những khoảnh khắc rạng rỡ bên gia đình', author: 'Trần Hoàng Nam', likes: 186, story: 'Thay vì lên lịch kín, mỗi người trong gia đình chọn một nơi muốn ghé và thay phiên dẫn đường.\n\nKhoảnh khắc tôi nhớ nhất là lúc cả nhà ngồi nghỉ bên nhau, khi chẳng ai còn để ý đến giờ.' },
  { slug: 'di-de-kham-pha', title: 'Đi để khám phá, trở về để yêu thêm cuộc sống', author: 'Lê Thảo Vy', likes: 162, story: 'Tôi thử một tuyến đường mới và hỏi người địa phương về những chỗ họ thích. Những cuộc trò chuyện ngắn khiến chuyến đi có thêm nhiều điểm dừng bất ngờ.\n\nKhi về nhà, tôi bắt đầu nhìn khu phố mình sống bằng sự tò mò tương tự.' },
  { slug: 'lang-nghe-chinh-minh', title: 'Hành trình chậm lại và lắng nghe chính mình', author: 'Phạm Gia Huy', likes: 138, story: 'Tôi chọn ở lại lâu hơn dự định. Buổi sáng uống cà phê, buổi chiều đi bộ và ghi vài dòng về những gì mình nhìn thấy.\n\nChuyến đi giúp tôi nhận ra mình thích những lịch trình có đủ khoảng nghỉ để thay đổi ý định.' },
  { slug: 'chuyen-di-sau-tuoi-30', title: 'Sau tuổi 30, những chuyến đi vẫn luôn mới', author: 'Vũ Ngọc Hà', likes: 127, story: 'Lần này, tôi thử một hoạt động mình từng ngại vì sợ làm không tốt. Người bạn đi cùng động viên tôi bắt đầu bằng phần dễ nhất.\n\nĐiều đáng nhớ nhất là cảm giác vui khi tự mình thử được một việc mới.' },
  { slug: 'hanh-trinh-thanh-xuan', title: 'Thanh xuân là những hành trình mình cùng nhau viết tiếp', author: 'Đỗ Phương Linh', likes: 109, story: 'Nhóm bạn tôi đã lâu mới sắp xếp được một chuyến đi cùng nhau. Chúng tôi mang theo vài tấm ảnh cũ và kể lại những chuyến đi thời còn đi học.\n\nCuối hành trình, cả nhóm chọn một bức ảnh mới để gửi vào cuộc trò chuyện chung.' },
  { slug: 'sang-som-ben-song-han', title: 'Một buổi sáng bên sông Hàn', author: 'Hồ Bảo Trâm', likes: 98, story: 'Tôi dậy sớm đi dọc bờ sông Hàn, ngắm những cây cầu lần lượt sáng lên trong nắng. Chuyến đi cho tôi một buổi sáng hiếm hoi không phải nhìn đồng hồ.' },
  { slug: 'chuyen-di-cua-hai-chi-em', title: 'Chuyến đi đầu tiên của hai chị em', author: 'Phan Hải Yến', likes: 92, story: 'Hai chị em tự chọn điểm dừng và thay phiên chụp ảnh. Về nhà, chúng tôi mới nhận ra bộ ảnh kể hai câu chuyện khác nhau về cùng một hành trình.' },
  { slug: 'mot-ngay-o-phu-quoc', title: 'Một ngày theo nhịp đảo Phú Quốc', author: 'Lương Minh Khang', likes: 84, story: 'Tôi dành cả ngày để đi bộ, thử món địa phương và nhìn mặt trời lặn trên biển. Những cuộc gặp dọc đường khiến tôi nhớ chuyến đi này hơn cả lịch trình đã lên sẵn.' },
  { slug: 'hen-nhau-o-bien', title: 'Hẹn nhau ở biển sau mười năm', author: 'Ngô Thanh Hà', likes: 79, story: 'Sau mười năm, nhóm bạn cũ mới có dịp cùng nhau ra biển. Chúng tôi dành một buổi tối kể lại những chuyện đã quên mất từ lâu.' },
  { slug: 'album-cua-ba-me', title: 'Một album mới cho ba mẹ', author: 'Bùi Quốc Toàn', likes: 74, story: 'Tôi đưa ba mẹ đi chơi và để hai người chọn mọi điểm dừng. Về nhà, ba mẹ cùng chọn ảnh để in thành một album đặt cạnh những cuốn ảnh cũ.' },
  { slug: 'theo-mui-bep-dia-phuong', title: 'Theo mùi bếp qua một khu chợ', author: 'Đặng Khánh An', likes: 68, story: 'Tôi ghé chợ sáng và hỏi người bán cách làm món mình vừa ăn. Câu chuyện bên bếp khiến tôi muốn mang công thức ấy về thử ở nhà.' },
  { slug: 'buoi-chieu-khong-lich-trinh', title: 'Buổi chiều không có lịch trình', author: 'Võ Minh Khuê', likes: 61, story: 'Tôi đổi kế hoạch sau khi nghe một người bạn chỉ đường ra bãi biển. Đó là quyết định ngẫu hứng nhất và cũng là kỷ niệm tôi thích nhất của chuyến đi.' },
  { slug: 'ky-niem-tuoi-ba-muoi', title: 'Kỷ niệm tuổi ba mươi bên những người bạn', author: 'Tạ Hoàng Phúc', likes: 57, story: 'Thay vì một bữa tiệc, tôi rủ bạn bè đi xa vài ngày. Mỗi người đem theo một món ăn và một câu chuyện để kể vào buổi tối.' },
  { slug: 'buc-anh-gui-ve-nha', title: 'Bức ảnh tôi gửi về nhà', author: 'Dương Thảo An', likes: 49, story: 'Tôi chụp một bức ảnh vào cuối ngày rồi gửi về cho gia đình. Cuộc gọi sau đó trở thành một phần đáng nhớ không kém khung cảnh trong ảnh.' },
];

function withDemoArtwork(entry: EntryPreview, index: number) {
  return { ...entry, image: votingProfiles[index].image, images: votingProfiles[index].gallery };
}

export const travelGlowEntries = entries.map(withDemoArtwork);

// Extra layout fixtures for the second batch on the Gala homepage.
const extraGalaStories: EntryPreview[] = [
  { slug: 'con-duong-ve-lang-chai', title: 'Con đường về làng chài', author: 'Bài dự thi minh họa', likes: 0, story: 'Tôi ra bến sớm để nhìn những chiếc thuyền trở về. Sau bữa sáng, tôi đi bộ qua làng và ghé một nhà làm nước mắm để nghe kể chuyện nghề.' },
  { slug: 'chuyen-di-cung-nhung-nguoi-ban-cu', title: 'Chuyến đi cùng những người bạn cũ', author: 'Bài dự thi minh họa', likes: 0, story: 'Chúng tôi chọn lại một nơi từng đi với nhau. Nhiều thứ đã đổi khác, nhưng cảm giác ngồi chuyện trò bên nhau vẫn giống chuyến đi đầu tiên.' },
  { slug: 'nang-muon-tren-dao', title: 'Nắng muộn trên đảo', author: 'Bài dự thi minh họa', likes: 0, story: 'Chiều cuối chuyến đi, tôi ở lại bãi biển thêm một lúc để chờ nắng tắt. Đó là khoảng nghỉ tôi nhớ nhất khi trở về.' },
];

export const travelGlowWinnerPreviews = [
  ...travelGlowEntries,
  ...extraGalaStories.map((entry, index) => withDemoArtwork(entry, travelGlowEntries.length + index)),
];

export type TravelGlowEntry = (typeof travelGlowEntries)[number];
