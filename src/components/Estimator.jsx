import { useState } from "react";
import { Calculator } from "lucide-react";
import { cars, baseVersion, imagePath } from "../data/cars";
import { vnd, numberText, estimate } from "../utils/money";
function MoneyInput({ label, value, onInput, placeholder = "Nhập số tiền" }) {
  return (
    <label>
      {label}
      <span className="amount">
        <input
          type="text"
          inputMode="numeric"
          value={numberText(value)}
          placeholder={placeholder}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[.,\s₫]/g, "");
            if (/^\d{0,12}$/.test(cleaned))
              onInput(cleaned ? Number(cleaned) : "");
          }}
        />
        <span>₫</span>
      </span>
    </label>
  );
}
export default function Estimator({ initial, consult }) {
  const [car, setCar] = useState(initial.car),
    [version, select] = useState(initial.version);
  const [price, change] = useState(car.versions[version] ?? "");
  const [fees, setFees] = useState(["", "", "", ""]);
  const total = estimate(price, ...fees);
  function update(c, v = baseVersion(c)) {
    setCar(c);
    select(v);
    change(c.versions[v] ?? "");
    setFees(["", "", "", ""]);
  }
  return (
    <section id="du-toan" className="soft">
      <div className="wrap section">
        <div className="kicker">Chi phí sở hữu</div>
        <h2>Dự toán lăn bánh</h2>
        <div className="estimate" data-reveal>
          <div>
            <div className="fields">
              <label>
                Dòng xe
                <select
                  value={car.id}
                  onChange={(e) =>
                    update(cars.find((c) => c.id === e.target.value))
                  }
                >
                  {cars.map((c) => (
                    <option key={c.id} value={c.id}>
                      Hyundai {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Phiên bản
                <select
                  value={version}
                  onChange={(e) => update(car, e.target.value)}
                >
                  {Object.keys(car.versions).map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <div className="wide">
                <MoneyInput
                  label="Giá xe"
                  value={price}
                  onInput={change}
                  placeholder="Nhập giá theo báo giá của bạn"
                />
              </div>
              {[
                "Lệ phí trước bạ",
                "Phí đăng ký biển số",
                "Phí đăng kiểm",
                "Bảo hiểm và phí khác",
              ].map((label, i) => (
                <MoneyInput
                  key={label}
                  label={label}
                  value={fees[i]}
                  onInput={(n) =>
                    setFees((old) => old.map((x, j) => (i === j ? n : x)))
                  }
                />
              ))}
            </div>
            <p className="note mt-4">
              Nhập các khoản phí bằng đồng, điền 0 nếu không áp dụng. Khi đổi
              phiên bản, hãy nhập lại phí theo nơi đăng ký.
            </p>
            <button className="reset" onClick={() => update(car, version)}>
              Đặt lại dự toán
            </button>
          </div>
          <div className="total">
            <div className="flex gap-2 items-center">
              <Calculator size={18} />
              Hyundai {car.name} · {version}
            </div>
            <img src={imagePath(car)} loading="lazy" alt={car.name} />
            <span>
              {total !== null
                ? "Tổng chi phí dự kiến"
                : "Tạm tính theo số đã nhập"}
            </span>
            <output aria-live="polite">
              {total !== null
                ? vnd(total)
                : price
                  ? vnd(price + fees.reduce((s, x) => s + Number(x), 0))
                  : "Chưa nhập giá xe"}
            </output>
            <small>
              {total !== null
                ? "Kết quả tham khảo, vui lòng xác nhận khi mua."
                : "Nhập đủ giá xe và các phí để tính tổng."}
            </small>
            <button
              className="btn black"
              onClick={() => consult(car, 5, version)}
            >
              Nhận dự toán chi tiết
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
