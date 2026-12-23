import { useState } from "react";
import { UsersRound, Gauge, Fuel, Phone, ArrowUpRight } from "lucide-react";
import { imagesBase } from "../utils/images.js";
import {
  cars,
  baseVersion,
  imagePath,
  priceSources,
  priceDate,
} from "../data/cars";
import { useTilt } from "../hooks/useMotion";
import { vnd } from "../utils/money";
// Giữ thứ tự của ba xe ở banner đầu trang, ưu tiên mẫu mới trong danh mục.
const catalogue = [
  ...cars.filter((c) => c.featured),
  ...cars.filter((c) => !c.featured),
];

function FeaturedCar({ car, detail, consult }) {
  return (
    <article id={car.id} className="car-card featured-car">
      <div className="featured-copy">
        <div className="kicker">
          Hyundai · {car.type} {car.seats} chỗ
        </div>
        <h3>{car.name}</h3>
        <div className="featured-specs">
          <span>{car.engine}</span>
          <span>{car.power} PS</span>
          <span>{car.torque} Nm</span>
        </div>
        <p>
          Giá từ <strong>{vnd(car.start)}</strong>
        </p>
        <div className="actions">
          <button className="btn red" onClick={() => detail(car)}>
            Xem chi tiết
          </button>
          <button className="btn glass" onClick={() => consult(car, 1)}>
            Nhận báo giá
          </button>
        </div>
      </div>
      <button
        className="featured-photo"
        aria-label={"Xem Hyundai " + car.name}
        onClick={() => detail(car)}
      >
        <img
          src={imagesBase + "gallery/" + car.images[0] + ".webp"}
          width="1920"
          height="1080"
          loading="lazy"
          alt={"Hyundai " + car.name}
        />
        <ArrowUpRight aria-hidden="true" />
      </button>
    </article>
  );
}

function CarCard({ car, detail, consult }) {
  const tilt = useTilt();
  return (
    <article {...tilt} className="car-card">
      <div className="car-title">
        <h3>Hyundai {car.name}</h3>
        <small>{car.type}</small>
      </div>
      <span className="muted">{baseVersion(car)}</span>
      <button
        className="vehicle"
        onClick={() => detail(car)}
        aria-label={"Xem Hyundai " + car.name}
      >
        <img
          src={imagePath(car)}
          loading="lazy"
          alt={"Hyundai " + car.name}
          width="640"
          height="300"
        />
      </button>
      <div className="highlights">
        <span>
          <UsersRound />
          {car.seats} chỗ
        </span>
        <span>
          <Fuel />
          {car.engine}
        </span>
        <span>
          <Gauge />
          {car.power} PS
        </span>
      </div>
      <div className="price">
        <div>
          <small>Giá niêm yết dòng xe từ</small>
          <strong>{vnd(car.start)}</strong>
        </div>
        <button
          className="call"
          title="Liên hệ tư vấn"
          aria-label={"Liên hệ tư vấn " + car.name}
          onClick={() => consult(car)}
        >
          <Phone size={19} />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="btn outline" onClick={() => detail(car)}>
          Xem chi tiết
        </button>
        <button className="btn black" onClick={() => consult(car, 1)}>
          Nhận báo giá
        </button>
      </div>
    </article>
  );
}
export default function Catalog(props) {
  const [filter, select] = useState("Tất cả");
  return (
    <section id="dong-xe" className="wrap section">
      <div className="section-head" data-reveal>
        <div>
          <div className="kicker">Bộ sưu tập Hyundai</div>
          <h2>Khám phá dòng xe</h2>
        </div>
        <div className="filters">
          {["Tất cả", "SUV", "Sedan", "Hatchback", "MPV"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => select(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="catalog">
        {catalogue
          .filter((car) => filter === "Tất cả" || filter === car.type)
          .map((car) =>
            car.featured ? (
              <FeaturedCar key={car.id} car={car} {...props} />
            ) : (
              <CarCard key={car.id} car={car} {...props} />
            ),
          )}
      </div>
      <p className="note mt-6">
        Giá khởi điểm theo{" "}
        <a href={priceSources.starting} target="_blank" rel="noreferrer">
          Hyundai Thành Công
        </a>{" "}
        ({priceDate}), chưa gồm chi phí lăn bánh. Thông số theo phiên bản ghi
        trên thẻ. Liên hệ để xác nhận giá hiện tại.
      </p>
    </section>
  );
}
