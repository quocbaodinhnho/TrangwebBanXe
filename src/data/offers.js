import { imagesBase } from "../utils/images.js";
export const offerContent = {
  title: "Ưu đãi theo dòng xe",
  defaultMessage:
    "Chọn mẫu xe để Quốc Bảo kiểm tra chương trình đang áp dụng cho phiên bản bạn quan tâm.",
  accessories: "Kiểm tra quà tặng phụ kiện theo xe và thời điểm nhận xe.",
  financing: "Tư vấn số tiền trả trước, thời hạn vay và hồ sơ trả góp.",
  image: imagesBase + "tucson-full.webp",
};
// Thêm thông tin đã xác nhận, ví dụ theo cấu trúc trong README. Ngày theo giờ Việt Nam.
export const offers = {};
export function activeOffer(
  id,
  today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date()),
) {
  const o = offers[id];
  return o?.source && o.from <= today && today <= o.until ? o : null;
}
