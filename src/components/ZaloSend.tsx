import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { socialConfig } from "../config/social";

// Xem trước tin nhắn, chép vào bộ nhớ tạm rồi mở Zalo của Duy. Dùng chung cho các form trên web.
// Link zalo.me không điền sẵn được nội dung chat, nên khách phải dán. Trang không lưu, không gửi dữ liệu đi đâu.

// Chép đồng bộ trước: chạy được cả trong trình duyệt của Facebook, Zalo và không mất quyền khi chuyển sang Zalo
async function copyText(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.readOnly = true;
  ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    /* thử cách dưới */
  }
  ta.remove();
  if (ok) return true;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function ZaloSend({ message, ready, notReadyLabel }: { message: string; ready: boolean; notReadyLabel: string }) {
  // Nhớ đúng tin đã chép: khách sửa form thì thông báo tự trở về ban đầu
  const [result, setResult] = useState<{ message: string; ok: boolean } | null>(null);
  const status = result?.message !== message ? "idle" : result.ok ? "ok" : "fail";

  const copy = () => {
    void copyText(message).then((ok) => setResult({ message, ok }));
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-brand-dark">Tin nhắn sẽ gửi</p>
        <p data-zalo-message className="mt-1.5 select-text whitespace-pre-wrap break-words rounded-lg border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-700">{message}</p>
      </div>
      <div>
        {ready ? (
          <a
            href={socialConfig.zalo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={copy}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-3 text-base font-bold text-white transition-colors hover:bg-brand-secondary"
          >
            <MessageCircle className="h-5 w-5" /> Chép tin và mở Zalo
          </a>
        ) : (
          <button type="button" disabled className="flex min-h-12 w-full items-center justify-center rounded-lg bg-gray-200 px-4 py-3 text-base font-bold text-gray-600">
            {notReadyLabel}
          </button>
        )}
        <p role="status" className="mt-3 text-sm leading-relaxed text-gray-600">
          {status === "ok" ? (
            <span className="font-semibold text-green-700"><Check className="mr-1 inline h-4 w-4" />Đã chép. Qua Zalo, nhấn giữ ô nhập tin, chọn Dán rồi gửi.</span>
          ) : status === "fail" ? (
            <span className="font-semibold text-brand-primary">Máy không cho chép tự động. Anh chị nhấn giữ khung tin ở trên để chép tay nhé.</span>
          ) : (
            <>Zalo mở ra ở khung chat với Duy ({socialConfig.phoneDisplay}). Anh chị nhấn giữ ô nhập tin, chọn <b>Dán</b> rồi gửi.</>
          )}
        </p>
        {ready && (
          <button type="button" onClick={copy} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline cursor-pointer">
            <Copy className="h-4 w-4" /> Chỉ chép tin
          </button>
        )}
        <p className="mt-1 text-xs text-gray-500">Trang này không lưu thông tin. Duy chỉ nhận được khi anh chị bấm gửi trong Zalo.</p>
      </div>
    </div>
  );
}
