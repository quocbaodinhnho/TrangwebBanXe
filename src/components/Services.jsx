import { useState } from "react";
import { Plus, Gift, WalletCards, Check, Phone } from "lucide-react";
import { cars } from "../data/cars";
import {
  faq,
  displayPhone,
  phone,
  zalo,
  advisorPhoto,
  isIllustration,
} from "../data/site";
import { activeOffer, offerContent } from "../data/offers";
import LeadForm from "./LeadForm";
export function Offers({ consult }) {
  const [car, select] = useState(cars[0]);
  const campaign = activeOffer(car.id);
  return (
    <section id="uu-dai" className="offers">
      <img
        className="banner"
        src={offerContent.image}
        loading="lazy"
        alt="Hyundai Tucson"
      />
      <div className="wrap section">
        <div data-reveal className="offer-copy">
          <div className="kicker">Khuyến mãi</div>
          <h2>{offerContent.title}</h2>
          <label>
            Dòng xe
            <select
              value={car.id}
              onChange={(e) =>
                select(cars.find((c) => c.id === e.target.value))
              }
            >
              {cars.map((c) => (
                <option key={c.id} value={c.id}>
                  Hyundai {c.name}
                </option>
              ))}
            </select>
          </label>
          <div aria-live="polite">
            <p>{campaign?.text || offerContent.defaultMessage}</p>
            {campaign && (
              <a
                href={campaign.source}
                className="underline"
                target="_blank"
                rel="noreferrer"
              >
                Điều kiện áp dụng đến{" "}
                {campaign.until.split("-").reverse().join("/")}
              </a>
            )}
            <p>
              <Gift />
              {campaign?.accessories || offerContent.accessories}
            </p>
            <p>
              <WalletCards />
              {campaign?.financing || offerContent.financing}
            </p>
          </div>
          <button className="btn red" onClick={() => consult(car, 4)}>
            Đăng ký nhận ưu đãi
          </button>
        </div>
      </div>
    </section>
  );
}
export function About() {
  return (
    <section className="wrap section about" id="gioi-thieu">
      <figure data-reveal>
        <img
          loading="lazy"
          src={advisorPhoto}
          alt={
            isIllustration
              ? "Minh họa buổi tư vấn tại showroom Hyundai"
              : "Quốc Bảo Hyundai Ngọc Phát"
          }
        />
        {isIllustration && <figcaption>Ảnh minh họa</figcaption>}
      </figure>
      <div data-reveal>
        <div className="kicker">Tư vấn bán hàng Hyundai</div>
        <h2>Xin chào, tôi là Quốc Bảo</h2>
        <p>
          Bạn cần xe đi làm mỗi ngày, đưa cả nhà đi xa hay gặp đối tác? Tại
          Hyundai Ngọc Phát, tôi sẽ cùng bạn chọn phiên bản phù hợp với nhu cầu
          và ngân sách.
        </p>
        {[
          "So sánh trang bị và chi phí lăn bánh từng phiên bản",
          "Hỗ trợ thủ tục mua xe, trả góp và đăng ký lái thử",
          "Đồng hành khi kiểm tra và nhận bàn giao xe",
        ].map((t) => (
          <div key={t} className="benefit">
            <Check size={19} />
            {t}
          </div>
        ))}
        <div className="actions">
          <a className="btn black" href={"tel:" + phone}>
            <Phone size={17} />
            {displayPhone}
          </a>
          <a
            className="btn outline"
            href={zalo}
            target="_blank"
            rel="noreferrer"
          >
            Nhắn Zalo
          </a>
        </div>
      </div>
    </section>
  );
}
export function Questions() {
  return (
    <div className="soft">
      <div className="wrap section questions">
        <section id="faq" data-reveal>
          <div className="kicker">Giải đáp</div>
          <h2>Câu hỏi thường gặp</h2>
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <section className="form-panel" id="tu-van" data-reveal>
          <h2>Đăng ký tư vấn</h2>
          <p>Để lại thông tin để Quốc Bảo liên hệ với bạn.</p>
          <LeadForm />
        </section>
      </div>
    </div>
  );
}
