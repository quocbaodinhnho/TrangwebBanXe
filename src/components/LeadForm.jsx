import { useRef, useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { cars } from "../data/cars";
import { needs, phone, displayPhone, zalo } from "../data/site";
export default function LeadForm({
  car,
  version = "",
  need = 0,
  lock = false,
}) {
  const [model, select] = useState(car?.name || "");
  const [trim, setTrim] = useState(version);
  const [state, update] = useState("idle");
  const [error, report] = useState("");
  const token = useRef(null);
  const busy = state === "pending";
  const selected = cars.find((c) => c.name === model);
  const direct = import.meta.env.GITHUB_PAGES && selected?.pagesDirectContact;
  async function send(e) {
    e.preventDefault();
    if (busy || direct) return;
    const form = new FormData(e.currentTarget);
    const name = form.get("name").trim();
    const mobile = form
      .get("phone")
      .replace(/[ .-]/g, "")
      .replace(/^\+84/, "0");
    if (name.length < 2) {
      report("Vui lòng nhập họ và tên từ 2 ký tự.");
      return;
    }
    if (!/^0[35789]\d{8}$/.test(mobile)) {
      report("Vui lòng nhập đúng số di động Việt Nam gồm 10 chữ số.");
      return;
    }
    update("pending");
    report("");
    try {
      token.current ??= crypto.randomUUID();
      const body = {
        name,
        phone: mobile,
        model: model || "Chưa xác định",
        version: trim,
        need: form.get("need"),
        consent: form.has("consent"),
        id: token.current,
      };
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok || !(await res.json()).ok) throw Error();
      update("done");
    } catch {
      update("idle");
      report(
        "Chưa xác nhận được yêu cầu. Hãy gửi lại hoặc gọi " +
          displayPhone +
          ".",
      );
    }
  }
  if (state === "done")
    return (
      <div role="status" className="success">
        <CheckCircle2 size={38} />
        <h3>Đã gửi thông tin</h3>
        <p>
          Cảm ơn bạn! Quốc Bảo sẽ liên hệ qua số điện thoại đã đăng ký
          {model ? " để tư vấn Hyundai " + model : ""}.
        </p>
        <button
          className="btn outline"
          onClick={() => {
            token.current = null;
            update("idle");
          }}
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  return (
    <form
      onSubmit={send}
      onChange={() => {
        token.current = null;
        report("");
      }}
    >
      <fieldset disabled={busy} className="fields">
        {!direct && (
          <>
            <label>
              Họ và tên
              <input
                name="name"
                required
                autoComplete="name"
                maxLength={80}
                placeholder="Nhập họ và tên"
              />
            </label>
            <label>
              Số điện thoại
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={18}
                required
                placeholder="Nhập số điện thoại"
              />
            </label>
          </>
        )}
        <label>
          Dòng xe quan tâm
          <select
            value={model}
            disabled={lock}
            onChange={(e) => {
              select(e.target.value);
              setTrim("");
            }}
          >
            {!lock && <option value="">Cần tư vấn chọn xe</option>}
            {cars.map((c) => (
              <option key={c.id} value={c.name}>
                Hyundai {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Phiên bản
          <select
            value={trim}
            disabled={!selected || (lock && direct)}
            onChange={(e) => setTrim(e.target.value)}
          >
            <option value="">Chưa xác định</option>
            {selected &&
              Object.keys(selected.versions).map((v) => (
                <option key={v}>{v}</option>
              ))}
          </select>
        </label>
        {direct ? (
          <div className="wide direct-contact">
            <p>Liên hệ Quốc Bảo để nhận báo giá và hẹn lịch lái thử.</p>
            <div className="actions">
              <a
                className="btn red"
                href={zalo}
                target="_blank"
                rel="noreferrer"
              >
                Nhắn Zalo
              </a>
              <a className="btn outline" href={"tel:" + phone}>
                Gọi {displayPhone}
              </a>
            </div>
          </div>
        ) : (
          <>
            <label className="wide">
              Nhu cầu tư vấn
              <select name="need" defaultValue={needs[need]}>
                {needs.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="consent wide">
              <input type="checkbox" name="consent" required />
              Tôi đồng ý để Quốc Bảo lưu thông tin và liên hệ tư vấn xe theo yêu
              cầu của tôi.
            </label>
            {error && (
              <p role="alert" className="wide">
                {error}
              </p>
            )}
            <button className="btn red wide">
              {busy ? (
                <>
                  <LoaderCircle className="animate-spin" />
                  Đang gửi…
                </>
              ) : (
                "Gửi thông tin"
              )}
            </button>
          </>
        )}
      </fieldset>
      {!direct && (
        <details className="privacy">
          <summary>Cách sử dụng thông tin</summary>
          <p>
            Thông tin bạn nhập được lưu trong cơ sở dữ liệu của trang để xử lý
            yêu cầu tư vấn. Để cập nhật, yêu cầu xóa hoặc ngừng liên hệ, hãy gọi{" "}
            <a href={"tel:" + phone}>{displayPhone}</a>.
          </p>
        </details>
      )}
    </form>
  );
}
