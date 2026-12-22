import { imagesBase } from "../utils/images.js";
import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { imagePath, baseVersion, priceSources } from "../data/cars";
import { vnd } from "../utils/money";
import Modal from "../components/Modal";
import LeadForm from "../components/LeadForm";
function Gallery({ car }) {
  const images = [
    imagePath(car),
    ...car.images.map((id) => imagesBase + "gallery/" + id + ".webp"),
  ];
  const [i, choose] = useState(0),
    [open, show] = useState(false);
  const next = (n) =>
    choose((old) => (old + n + images.length) % images.length);
  const controls = (
    <>
      <button className="left" aria-label="Ảnh trước" onClick={() => next(-1)}>
        <ChevronLeft />
      </button>
      <button
        className="right"
        aria-label="Ảnh kế tiếp"
        onClick={() => next(1)}
      >
        <ChevronRight />
      </button>
    </>
  );
  const photo = (
    <img
      src={images[i]}
      alt={"Hyundai " + car.name + " · ảnh " + (i + 1) + " / " + images.length}
      className={i ? "" : "cutout"}
      key={i}
    />
  );
  return (
    <div>
      <div className="gallery">
        <button
          className="open-photo"
          onClick={() => show(true)}
          aria-label="Phóng to ảnh"
        >
          {photo}
          <Maximize2 />
        </button>
        {controls}
      </div>
      <div className="thumbs">
        {images.map((src, n) => (
          <button
            key={src}
            aria-label={"Ảnh " + (n + 1)}
            aria-pressed={n === i}
            onClick={() => choose(n)}
          >
            <img src={src} alt="" />
          </button>
        ))}
      </div>
      {open && (
        <Modal
          label={"Thư viện ảnh " + car.name}
          close={() => show(false)}
          styleName="lightbox"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") next(-1);
            if (e.key === "ArrowRight") next(1);
          }}
        >
          {photo}
          {controls}
        </Modal>
      )}
    </div>
  );
}
export default function CarDetail({ car, close, calculate }) {
  const [choice, pick] = useState({ version: baseVersion(car) });
  const quote = useRef();
  function ask(v) {
    pick({ version: v });
    quote.current.scrollIntoView({ block: "start" });
  }
  return (
    <Modal
      label={"Chi tiết Hyundai " + car.name}
      close={close}
      styleName="detail"
    >
      <div className="kicker">
        {car.type} • {car.seats} chỗ • {car.power} PS
      </div>
      <h2>Hyundai {car.name}</h2>
      <div className="detail-grid">
        <Gallery car={car} />
        <div>
          <h3>Trang bị bản {baseVersion(car)}</h3>
          {[
            "Ngoại thất",
            "Nội thất",
            "Động cơ và vận hành",
            "Công nghệ an toàn",
          ].map((title, i) => (
            <div className="feature" key={title}>
              <h4>{title}</h4>
              <p>{car.features[i]}</p>
            </div>
          ))}
          <a
            className="source"
            href={"https://hyundai.thanhcong.vn/" + car.path + "?attr=thong-so"}
            target="_blank"
            rel="noreferrer"
          >
            Thông số từ Hyundai Thành Công
          </a>
        </div>
      </div>
      <h3>Phiên bản và bảng giá</h3>
      <table>
        <thead>
          <tr>
            <th>Phiên bản</th>
            <th>Giá tham khảo</th>
            <th>
              <span className="sr-only">Yêu cầu tư vấn</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(car.versions).map(([v, price]) => (
            <tr key={v}>
              <td>{v}</td>
              <td>{vnd(price)}</td>
              <td>
                <button onClick={() => ask(v)}>Báo giá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note mt-4">
        Nguồn giá{" "}
        {car.id === "tucson" ? (
          <>
            <a href={priceSources.tucson} target="_blank" rel="noreferrer">
              HTV Tucson
            </a>{" "}
            và{" "}
            <a href={priceSources.hybrid} target="_blank" rel="noreferrer">
              Tucson Hybrid
            </a>
          </>
        ) : (
          <a href={priceSources.dealer} target="_blank" rel="noreferrer">
            Hyundai Ngọc Phát
          </a>
        )}
        . Giá có thể thay đổi, chưa gồm chi phí lăn bánh. Các phiên bản cần xác
        nhận thêm được ghi “Liên hệ”.
      </p>
      <button
        className="btn black mt-5"
        onClick={() => calculate(car, choice.version)}
      >
        Dự toán lăn bánh
      </button>
      <div ref={quote} className="quote">
        <h3>Nhận báo giá Hyundai {car.name}</h3>
        <LeadForm
          key={choice.version}
          car={car}
          need={1}
          lock
          version={choice.version}
        />
      </div>
    </Modal>
  );
}
