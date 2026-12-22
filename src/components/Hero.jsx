import { imagesBase } from "../utils/images.js";
import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  Mouse,
} from "lucide-react";
import { cars } from "../data/cars";
export default function Hero({ consult, detail }) {
  const [slide, set] = useState(0),
    [ready, loaded] = useState(false);
  const car = cars[slide],
    touch = useRef(null);
  const change = (dir) => {
    loaded(false);
    set((n) => (n + dir + 3) % 3);
  };
  const src = imagesBase + car.id;
  return (
    <section
      className="hero"
      id="trang-chu"
      aria-label="Xe nổi bật"
      onTouchStart={(e) => (touch.current = e.touches[0])}
      onTouchEnd={(e) => {
        const a = touch.current,
          b = e.changedTouches[0];
        if (!a) return;
        const dx = b.clientX - a.clientX;
        if (
          Math.abs(dx) > 65 &&
          Math.abs(dx) > Math.abs(b.clientY - a.clientY) * 1.6
        )
          change(dx < 0 ? 1 : -1);
      }}
    >
      <div className="wall">
        <img
          key={slide}
          className={ready ? "car-in" : ""}
          src={src + "-full.webp"}
          srcSet={
            src +
            "-small.webp 1040w," +
            src +
            "-full.webp 1774w," +
            src +
            "-4k.webp 3840w"
          }
          sizes="(max-width: 850px) 165vw, 100vw"
          alt={"Hyundai " + car.name + " – minh họa"}
          fetchPriority="high"
          onLoad={() => loaded(true)}
        />
      </div>
      {!ready && (
        <div className="loading" role="status" aria-label="Đang tải ảnh xe" />
      )}
      <div className="wrap hero-inner">
        <div className="intro">
          <h1 className="headline">
            <div>
              <span>KHÁM PHÁ</span>
            </div>{" "}
            <div>
              <span>THẾ GIỚI</span>
            </div>{" "}
            <div>
              <span>HYUNDAI</span>
            </div>
          </h1>
          <p>Đồng hành cùng bạn lựa chọn chiếc xe phù hợp.</p>
          <div className="actions">
            <a href="#dong-xe" className="btn red">
              Xem dòng xe
            </a>
            <button className="btn glass" onClick={() => consult(car)}>
              <MessageSquareText size={18} />
              Nhận tư vấn ngay
            </button>
          </div>
        </div>
        <div className="slider-controls">
          <div className="step">
            <button aria-label="Xe trước" onClick={() => change(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Xe tiếp theo" onClick={() => change(1)}>
              <ChevronRight />
            </button>
            <div className="track">
              <b>0{slide + 1}</b>
              <span>
                <i style={{ width: ((slide + 1) * 100) / 3 + "%" }} />
              </span>
              03
            </div>
          </div>
          <a className="scroll" href="#dong-xe">
            <Mouse size={21} strokeWidth={1.5} />
            Cuộn để khám phá
          </a>
          <button
            className="model"
            aria-live="polite"
            onClick={() => detail(car)}
          >
            <span>Hyundai {car.name}</span>
            <small>
              {car.type} · {car.seats} chỗ
            </small>
          </button>
        </div>
      </div>
    </section>
  );
}
