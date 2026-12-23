# Quốc Bảo Hyundai Ngọc Phát

Website tư vấn xe bằng React 19, Vite 7, Tailwind CSS 4, GSAP và Lucide. Chạy thử tại máy dùng SQLite. Có kèm API Cloudflare Worker cho môi trường có D1. Trang không tự đăng bài, gửi tin nhắn hay đặt lịch lái thử.

## Palisade Hybrid 2026 trên GitHub Pages

Trong `src/data/cars.js`, tìm `id: "palisade-hybrid"`. Mẫu này tách riêng khỏi Palisade máy dầu. Sửa giá khởi điểm ở `start` và giá từng phiên bản ở `versions`, nhập số nguyên theo đồng Việt Nam. Khi đổi tên phiên bản, đổi cả khóa tương ứng trong `specsByVersion`. Đối chiếu [bảng thông số](https://hyundai.thanhcong.vn/palisade-hybrid?attr=thong-so) và cập nhật ngày cùng liên kết công bố giá khi có thay đổi.

Ảnh xe trong dự toán nằm ở `public/images/palisade-hybrid.webp`. Năm ảnh chi tiết nằm ở `public/images/gallery/palisade-hybrid0.webp` đến `palisade-hybrid4.webp`. Ảnh số 0 cũng được dùng cho thẻ nổi bật. Khi thay ảnh, giữ đúng định dạng WebP, tên tệp và cập nhật mô tả trong `imageLabels` nếu cần. Nguồn ảnh được ghi trong `images.txt`.

Chạy `npm.cmd run build:docs` sau khi sửa mã nguồn hoặc ảnh trên Windows. Đưa cả mã nguồn và thư mục `docs` đã tạo lên nhánh `main`. Trên GitHub Pages, yêu cầu báo giá Palisade Hybrid dùng Zalo và điện thoại. Khi chạy `npm run dev`, mẫu xe này dùng biểu mẫu và SQLite như các xe khác.

## 1. Mở trong Visual Studio Code

1. Tải tệp ZIP, chọn **Extract All…** trên Windows hoặc nhấp đúp trên macOS.
2. Cài [Node.js 24 LTS](https://nodejs.org/) (gồm npm) và [Visual Studio Code](https://code.visualstudio.com/).
3. Mở VS Code, vào **File → Open Folder…**, chọn thư mục **quoc-bao-hyundai** có package.json, src và server.
4. Vào **Terminal → New Terminal**, chạy lần lượt.

~~~sh
node -v
npm install
npm run dev
~~~

Mở đúng đường dẫn Local do Vite in ra, thường là http://localhost:5173. Giữ Terminal mở và nhấn Ctrl+C để dừng. Không mở trực tiếp index.html. Nếu cổng đã được dùng, Vite sẽ chọn cổng khác.

## 2. Xem yêu cầu tư vấn

Chạy trang qua localhost, chọn **Nhận báo giá**, nhập dữ liệu thử, chọn phiên bản, đồng ý và bấm **Gửi thông tin**. Mở Terminal thứ hai trong cùng thư mục rồi chạy:

~~~sh
npm run leads
~~~

- Lệnh chỉ đọc bảng enquiries của .data/leads.sqlite trên chính máy này. Thời gian tạo lưu theo UTC. Thư mục .data tự tạo khi chạy dev hoặc preview, không nằm trong ZIP.
- Website trực tuyến lưu ở D1 riêng. Chủ trang có thể xem bảng **enquiries** bằng công cụ quản trị cơ sở dữ liệu của nơi triển khai. Với bản riêng tư trong ChatGPT, có thể yêu cầu ChatGPT đọc bảng enquiries của trang này. Lệnh npm run leads không tải dữ liệu trên mạng.
- API POST /api/leads kiểm tra tên, số di động Việt Nam, nhu cầu, mẫu xe, phiên bản và sự đồng ý. Mã id duy nhất giúp tránh lưu trùng khi người dùng thử gửi lại. Một số điện thoại có thể tạo nhiều yêu cầu mới.
- Thông báo thành công xác nhận dữ liệu đã lưu. Việc tư vấn, xác nhận giá và đặt lịch cần người phụ trách xử lý. Tránh dùng thông tin khách hàng thật trong lúc thử.

## 3. Cấu trúc mã nguồn

~~~text
public/images/             ảnh WebP, banner, ảnh tư vấn và gallery/
src/
  assets/                  logo
  components/              header, hero, thẻ xe, ước tính, ưu đãi, form và hộp thoại
  pages/CarDetail.jsx      chi tiết theo mẫu xe, lightbox và bảng giá
  data/cars.js             10 mẫu xe, phiên bản, giá bằng VND và thông số
  data/site.js             thông tin Quốc Bảo, liên hệ, nhu cầu và FAQ
  data/offers.js           nội dung và thời hạn ưu đãi
  styles/                  CSS, responsive và hiệu ứng
  hooks/useMotion.js       GSAP, parallax, hiệu ứng xuất hiện và 3D
  utils/money.js           định dạng tiền và tính tổng
  App.jsx                  điều phối các phần và cửa sổ tư vấn
  main.jsx                 khởi tạo React
server/
  api.js                   xác thực và SQL
  crm.js                   hàm đồng bộ tùy chọn
  worker.js, build.js      API và đóng gói cho Worker
  api.test.js, list.js     kiểm thử và xem dữ liệu cục bộ
vite.config.js             Vite, React, Tailwind, SQLite cục bộ
images.txt                 nguồn hình xe trong danh mục và gallery
~~~

## 4. Việc cần làm trước khi quảng bá

### Điện thoại, Zalo, Fanpage và ảnh cá nhân

Trong src/data/site.js thay giá trị facebookUrl bằng liên kết HTTPS đầy đủ, giữ dấu nháy. Khi chưa điền URL, nút Facebook mở trang tìm kiếm theo tên. Hotline 0964240404 và Zalo dùng chung biến phone. Nếu đổi, hãy sửa cả displayPhone và thông tin trong index.html.

Đặt ảnh chân dung đã được phép sử dụng tại public/images/quoc-bao.webp, đổi advisorPhoto thành '/images/quoc-bao.webp' và isIllustration thành false. Ảnh hiện tại minh họa buổi tư vấn bằng AI, không phải chân dung Quốc Bảo.

### Cập nhật xe và giá

Mở src/data/cars.js. Mỗi xe có id, name, type, seats, engine, power, path, start, versions, images và features.

- start là giá khởi điểm toàn dòng tính bằng VND. Dữ liệu tham khảo từ [HTV](https://lead.hyundai.thanhcong.vn/) trong đợt tháng 10/2026. Cập nhật priceDate và priceSources khi đổi nguồn. Để null khi không có căn cứ.
- versions là tập tên phiên bản và số tiền nguyên VND. Chưa có giá đáng tin cậy thì giữ null. Thông số thẻ áp dụng cho phiên bản đầu tiên. Khi đổi thứ tự, cập nhật thông số và bốn mô tả tương ứng. Không dùng giá khởi điểm làm báo giá mặc định cho mọi phiên bản.
- Giá tham khảo từng phiên bản đã điền dựa trên [bảng giá đại lý](https://hyundaingocphat.com/product/bang_gia) và các công bố của HTV cho Tucson ở priceSources. Những mục nguồn không thống nhất, thiếu hoặc bằng 0 được để liên hệ. Chốt lại với đại lý trước khi đưa quảng cáo lên mạng.
- Chi phí lăn bánh bằng giá xe cộng 4 khoản phí người dùng nhập. Mỗi ô dùng VND, không phải phần trăm. Khi còn ô trống, chỉ hiển thị tạm tính. Điền 0 nếu khoản phí không áp dụng. Công cụ không tự tra biểu phí và không gửi các con số này vào CRM.
- Ảnh thẻ là public/images/ID.webp. Mảng images tham chiếu tên tệp trong public/images/gallery không kèm đuôi .webp. Ảnh xe từ Hyundai Thành Công. Nguồn logo [Hyundai Motor Company trên Wikimedia Commons](https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_Motor_Company_logo.svg). Xác nhận quyền dùng thương mại của logo và hình ảnh trước khi quảng bá.
- Ba xe đầu là slide, mỗi mẫu dùng ID-small.webp, ID-full.webp và ID-4k.webp. Ảnh AI được xuất 3 cỡ, bản 3.840 × 1.920 px được nội suy từ 1.774 × 887 px. Ảnh chi tiết tùy nguồn, không phải tất cả đều 4K. Khi thay ảnh giữ tỷ lệ 2:1, đặt xe phía phải. Nếu thay slide đầu, sửa cả preload trong index.html.

### Khuyến mãi

Sửa offerContent trong src/data/offers.js để thay banner và nội dung chung. Biến offers để trống cho tới khi có chương trình đã xác nhận. Mỗi mục dùng id xe. Thay phần giữ chỗ trước khi dùng.

~~~js
export const offers = {
  santa: {
    from: 'YYYY-MM-DD',
    until: 'YYYY-MM-DD',
    text: 'Nội dung đại lý đã duyệt kèm điều kiện phiên bản',
    accessories: 'Thông tin phụ kiện đã xác nhận',
    financing: 'Điều kiện hỗ trợ trả góp đã xác nhận',
    source: 'https://example.com/thong-bao'
  }
}
~~~

Trang chỉ hiển thị chương trình có nguồn và trong khoảng ngày theo giờ Việt Nam. Khi chưa có chương trình, khách có thể gửi yêu cầu hỏi ưu đãi.

## 5. Kiểm thử và triển khai

~~~sh
npm test
npm run build
npm run preview
~~~

Bộ kiểm thử kiểm tra SQLite, trường sai, trường hợp thiếu đồng ý, gửi lặp, danh mục, ảnh và phép cộng dự toán. Preview chạy bản build với API SQLite cục bộ. Dùng Node 24 để tránh thiếu node:sqlite. Nếu PowerShell chặn npm.ps1, chuyển terminal sang Command Prompt hoặc dùng npm.cmd. Khi thiếu package, chạy npm ci với package-lock.json đã cung cấp.

Đầu ra dist/client có giao diện. dist/server/index.js là Worker ES module độc lập chứa giao diện và API. Nếu tự triển khai trên Cloudflare Workers, tạo cơ sở dữ liệu D1 và gắn binding tên DB, chọn ngày tương thích hiện hành và dùng gói hỗ trợ kích thước Worker đã build. Bảng enquiries tự tạo ở lần gửi đầu tiên. Cũng có thể phục vụ dist/client qua CDN và chuyển /api/leads đến backend riêng trên cùng tên miền. Chỉ đưa giao diện lên hosting tĩnh sẽ khiến form không lưu được. Không dùng vite dev hay preview làm máy chủ công khai.

Khi mở truy cập cho khách, dùng HTTPS, kiểm tra form từ thiết bị bên ngoài, đặt giới hạn tần suất cho POST /api/leads, phân quyền quản trị, hoàn thiện thông báo dữ liệu cá nhân và xác định thời hạn lưu. Không chia sẻ .data, mã truy cập CRM hoặc danh sách số điện thoại. Bản private cần được chủ trang chuyển quyền truy cập hoặc triển khai lên tên miền riêng trước khi gửi khách.

## 6. Kết nối Google Sheets hoặc CRM

server/crm.js đã có hàm syncLead. Mặc định không truyền dữ liệu ra ngoài. Để bật, cấu hình biến môi trường CRM_URL và bí mật CRM_TOKEN trên máy chủ hoặc Worker, sau đó khởi động lại. Tuyệt đối không đặt token vào src hoặc biến VITE_. Khi chạy tại máy, thiết lập biến môi trường trong phiên Terminal trước npm run dev.

Sau khi ghi mới, hệ thống gửi POST JSON gồm id, name, phone, model, version, need qua HTTPS với Authorization Bearer và Idempotency-Key. Đích cần xác thực, lọc dữ liệu và chống trùng theo id. Với Google Sheets, dùng một dịch vụ trung gian có quyền ghi bảng tính, định dạng cột điện thoại là văn bản và ghi giá trị thô. Chưa có tài khoản Google hoặc CRM nào được kết nối. Nếu đồng bộ lỗi, dữ liệu vẫn ở SQLite hoặc D1, nhật ký ghi mã yêu cầu để đối soát thủ công. Không có tự động gửi lại.
