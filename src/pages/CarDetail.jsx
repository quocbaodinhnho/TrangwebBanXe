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
  const [i, choose] = useState(car.featured ? 1 : 0),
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
      alt={
        "Hyundai " +
        car.name +
        " · " +
        (car.imageLabels?.[i] ?? "ảnh " + (i + 1) + " / " + images.length)
      }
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
            aria-label={car.imageLabels?.[n] ?? "Ảnh " + (n + 1)}
            aria-pressed={n === i}
            onClick={() => choose(n)}
          >
            <img src={src} alt="" />
          </button>
        ))}
      </div>
      {car.imageLabels && (
        <p className="gallery-caption" aria-live="polite">
          {car.imageLabels[i]} · {i + 1}/{images.length}
        </p>
      )}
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
function VersionSpecs({ car, version, onVersion }) {
  const spec = car.specsByVersion[version];
  const rows = [
    ["Công suất kết hợp", car.power + " PS"],
    ["Mô-men xoắn", car.torque + " Nm"],
    ["Dẫn động", spec.drive],
    ["Dài × rộng × cao", spec.length + " × 1980 × 1805 mm"],
    ["Trục cơ sở", "2970 mm"],
    ["Vành xe", spec.wheels + " inch"],
    ["Túi khí", spec.airbags],
  ];
  return (
    <>
      <label>
        Chọn phiên bản
        <select value={version} onChange={(e) => onVersion(e.target.value)}>
          {Object.keys(car.versions).map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <div aria-live="polite" className="trim-details">
        <strong>{vnd(car.versions[version])}</strong>
        <dl>
          {rows.map(([title, value]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p>{spec.cabin}</p>
      </div>
    </>
  );
}
export default function CarDetail({ car, close, calculate }) {
  const [choice, pick] = useState({ version: baseVersion(car) });
  const quote = useRef();
  function ask(v) {
    pick({ version: v });
    requestAnimationFrame(() =>
      quote.current?.scrollIntoView({ block: "start" }),
    );
  }
  return (
    <Modal
      label={"Chi tiết Hyundai " + car.name}
      close={close}
      styleName={car.specsByVersion ? "detail trim-detail" : "detail"}
    >
      <div className="kicker">
        {car.type} • {car.seats} chỗ • {car.power} PS
      </div>
      <h2>Hyundai {car.name}</h2>
      <div className="detail-grid">
        <div>
          <Gallery car={car} />
          {car.specsByVersion && (
            <p className="note mt-4">
              Ảnh từ Hyundai Thành Công Việt Nam. Màu sắc và trang bị có thể
              khác tùy phiên bản.
            </p>
          )}
        </div>
        <div>
          {car.specsByVersion ? (
            <VersionSpecs
              car={car}
              version={choice.version}
              onVersion={(version) => pick({ version })}
            />
          ) : (
            <h3>Trang bị bản {baseVersion(car)}</h3>
          )}
          {!car.specsByVersion && <Features car={car} />}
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
      {car.specsByVersion && (
        <div className="shared-features">
          <Features car={car} />
        </div>
      )}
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
      {car.priceSource ? (
        <p className="note mt-4">
          Giá bán lẻ khuyến nghị đã gồm VAT, chưa gồm chi phí lăn bánh.{" "}
          <a href={car.priceSource} target="_blank" rel="noreferrer">
            Hyundai Thành Công công bố ngày {car.pricePublished}
          </a>
          .
        </p>
      ) : (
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
          . Giá có thể thay đổi, chưa gồm chi phí lăn bánh. Các phiên bản cần
          xác nhận thêm được ghi “Liên hệ”.
        </p>
      )}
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

function Features({ car }) {
  return [
    "Ngoại thất",
    "Nội thất",
    "Động cơ và vận hành",
    "Công nghệ an toàn",
  ].map((title, i) => (
    <div className="feature" key={title}>
      <h4>{title}</h4>
      <p>{car.features[i]}</p>
    </div>
  ));
}
