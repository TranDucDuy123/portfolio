import { useId, useMemo, useState } from "react";
import ZaloSend from "./ZaloSend";

// Form lấy nhu cầu cuối bài: soạn tin từ các ô đã chọn, phần chép và mở Zalo nằm ở ZaloSend.

const DANG_DUNG = ["Chưa dùng", "ChatGPT", "Gemini", "Claude", "Công cụ khác"];
const CAM_NHAN = ["Chưa biết bắt đầu từ đâu", "Có dùng nhưng kết quả không đúng ý", "Dùng ổn, muốn làm thêm", "Lo lộ thông tin"];
const VIEC = ["Viết nội dung", "Làm video", "Trả lời khách", "Làm website", "Quản lý đơn, khách, công việc", "Báo cáo, số liệu", "Làm app riêng"];

function Chips({ legend, hint, options, value, onToggle }: { legend: string; hint?: string; options: string[]; value: string[]; onToggle: (o: string) => void }) {
  return (
    <fieldset>
      <legend className="font-display font-bold text-sm text-brand-dark">
        {legend} {hint && <span className="font-sans font-normal text-gray-500">{hint}</span>}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={`min-h-11 rounded-lg border px-3.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                on ? "border-brand-primary bg-brand-primary font-semibold text-white" : "border-gray-300 bg-white text-gray-700 hover:border-brand-primary"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function NhuCauZaloForm({ articleTitle }: { articleTitle: string }) {
  const id = useId();
  const [dung, setDung] = useState<string[]>([]);
  const [camNhan, setCamNhan] = useState<string[]>([]);
  const [viec, setViec] = useState<string[]>([]);
  const [ten, setTen] = useState("");
  const [nganh, setNganh] = useState("");
  const [them, setThem] = useState("");

  const toggle = (list: string[], set: (v: string[]) => void) => (o: string) => set(list.includes(o) ? list.filter((x) => x !== o) : [...list, o]);
  const pickOne = (list: string[], set: (v: string[]) => void) => (o: string) => set(list.includes(o) ? [] : [o]);
  // "Chưa dùng" không đi chung với tên công cụ
  const toggleDung = (o: string) =>
    setDung(dung.includes(o) ? dung.filter((x) => x !== o) : o === "Chưa dùng" ? [o] : [...dung.filter((x) => x !== "Chưa dùng"), o]);

  const ready = viec.length > 0 || them.trim() !== "";
  const message = useMemo(
    () =>
      [
        `Chào Duy, mình${ten.trim() ? ` là ${ten.trim()},` : ""} vừa đọc bài "${articleTitle}".`,
        nganh.trim() && `- Ngành: ${nganh.trim()}`,
        dung.length > 0 && `- AI đang dùng: ${dung.join(", ")}`,
        camNhan.length > 0 && `- Hiện tại: ${camNhan.join(", ")}`,
        viec.length > 0 && `- Muốn nhẹ việc: ${viec.join("; ")}`,
        them.trim() && `- Nói thêm: ${them.trim()}`,
        "Duy gợi ý giúp mình nên bắt đầu từ việc nào nhé.",
      ]
        .filter(Boolean)
        .join("\n"),
    [articleTitle, ten, nganh, dung, camNhan, viec, them],
  );

  const field = "mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base text-brand-dark focus:border-brand-primary focus:outline-hidden focus:ring-1 focus:ring-brand-primary";

  return (
    <section id="nhu-cau" aria-labelledby={`${id}-h`} className="scroll-mt-24 rounded-2xl border border-gray-200 bg-brand-light p-5 sm:p-7">
      <h2 id={`${id}-h`} className="font-display text-xl font-extrabold text-brand-dark">Kể Duy nghe việc đang làm anh chị mệt</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">Chọn vài ô, chưa tới một phút. Tin nhắn được soạn sẵn ở dưới.</p>

      <div className="mt-6 space-y-6">
        <Chips legend="Anh chị muốn nhẹ việc nào?" hint="(chọn được nhiều)" options={VIEC} value={viec} onToggle={toggle(viec, setViec)} />
        <Chips legend="Hiện tại anh chị đang dùng AI nào?" options={DANG_DUNG} value={dung} onToggle={toggleDung} />
        <Chips legend="Anh chị thấy AI sao rồi?" options={CAM_NHAN} value={camNhan} onToggle={pickOne(camNhan, setCamNhan)} />

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Tên anh chị
            <input className={field} value={ten} onChange={(e) => setTen(e.target.value)} autoComplete="name" maxLength={60} placeholder="Không bắt buộc" />
          </label>
          <label className="block text-sm font-semibold text-brand-dark">
            Đang kinh doanh gì?
            <input className={field} value={nganh} onChange={(e) => setNganh(e.target.value)} maxLength={80} placeholder="Ví dụ: tiệm bánh, spa" />
          </label>
        </div>
        <label className="block text-sm font-semibold text-brand-dark">
          Kể thêm nếu muốn
          <textarea className={field} rows={3} value={them} onChange={(e) => setThem(e.target.value)} maxLength={400} placeholder="Ví dụ: tối nào cũng ngồi trả lời giá cho khách" />
        </label>

        <ZaloSend message={message} ready={ready} notReadyLabel="Chọn ít nhất một việc ở trên" />
      </div>
    </section>
  );
}
