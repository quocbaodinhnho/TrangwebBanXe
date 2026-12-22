import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "../assets/hyundai.svg";
import {
  phone,
  brand,
  facebookLink,
  facebookUrl,
  displayPhone,
  zalo,
} from "../data/site";
const links = [
  ["trang-chu", "Trang chủ"],
  ["dong-xe", "Dòng xe"],
  ["du-toan", "Dự toán"],
  ["uu-dai", "Ưu đãi"],
  ["gioi-thieu", "Giới thiệu"],
  ["faq", "FAQ"],
];
const fbLabel = facebookUrl
  ? "Facebook " + brand
  : "Tìm " + brand + " trên Facebook";
export function Identity() {
  return (
    <a className="identity" href="#trang-chu" aria-label={brand}>
      <span className="badge">
        <img src={logo} alt="Hyundai" />
      </span>
      <span>
        Quốc Bảo<small>Hyundai Ngọc Phát</small>
      </span>
    </a>
  );
}
export function Header() {
  const [open, toggle] = useState(false),
    [current, set] = useState("trang-chu"),
    [dark, shade] = useState(false);
  useEffect(() => {
    const els = [...links, ["tu-van"]].map(([id]) =>
      document.getElementById(id),
    );
    const update = () => {
      shade(window.scrollY > 28);
      set(els.filter((el) => el.getBoundingClientRect().top < 140).at(-1)?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={open || dark ? "solid" : ""}
      onKeyDown={(e) => e.key === "Escape" && toggle(false)}
      onClick={(e) => e.target.closest("a") && toggle(false)}
    >
      <div className="wrap headrow">
        <Identity />
        <nav
          className={open ? "expanded" : ""}
          aria-label="Điều hướng chính"
          id="menu"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={id === current ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="hotline" href={"tel:" + phone}>
          <Phone size={17} fill="currentColor" />
          {displayPhone}
        </a>
        <button
          className="toggle"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function ContactDock() {
  return (
    <aside aria-label="Liên hệ nhanh" className="dock">
      <a
        href={"tel:" + phone}
        aria-label={"Gọi " + displayPhone}
        title={"Gọi " + displayPhone}
      >
        <Phone fill="currentColor" size={20} />
      </a>
      <a
        href={zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo"
        title="Nhắn Zalo"
      >
        <b>Zalo</b>
      </a>
      <a
        href={facebookLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={fbLabel}
        title={fbLabel}
      >
        <svg viewBox="0 0 24 24" width="24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M14.4 23V13.3h3.4l.55-3.95H14.4V6.86c0-1.12.31-1.92 1.97-1.92H18.6V1.4a28 28 0 0 0-3.1-.17c-3.22 0-5.42 1.96-5.42 5.54v2.58H6.5v3.95h3.58V23z"
          />
        </svg>
      </a>
    </aside>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <Identity />
          <div>
            <strong>Liên hệ Quốc Bảo</strong>
            <a href={"tel:" + phone}>Hotline · {displayPhone}</a>
            <a href={zalo} target="_blank" rel="noreferrer">
              Zalo · {displayPhone}
            </a>
          </div>
          <div>
            <strong>Facebook</strong>
            <a href={facebookLink} target="_blank" rel="noreferrer">
              {facebookUrl ? "Fanpage" : "Tìm trang"} · {brand}
            </a>
            <a href="#trang-chu">Về đầu trang</a>
          </div>
        </div>
        <div className="legal">
          © {new Date().getFullYear()} {brand}. Trang tư vấn cá nhân. Báo giá lăn bánh . Trang bị và hình ảnh có thể khác theo phiên bản.
        </div>
      </div>
    </footer>
  );
}
