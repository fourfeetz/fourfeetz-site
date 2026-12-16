"use client";
import { useState } from "react";
export default function Upload({
  name,
  initial,
}: {
  name: string;
  initial: string;
}) {
  const [image, setImage] = useState(initial),
    [status, setStatus] = useState("");
  return (
    <div>
      <label>
        썸네일
        <input
          name={name}
          className="w-full"
          required
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </label>
      <input
        type="file"
        aria-label="썸네일 업로드"
        accept="image/jpeg,image/png,image/webp"
        disabled={status === "업로드 중"}
        className="w-full"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const data = new FormData();
          data.append("file", file);
          setStatus("업로드 중");
          setImage("");
          try {
            const res = await fetch("/api/admin/upload", {
              method: "POST",
              body: data,
            });
            if (!res.ok) throw Error();
            setImage((await res.json()).url);
            setStatus("업로드 완료");
          } catch {
            setStatus("업로드 실패. 파일 용량과 저장소 설정을 확인하세요.");
          }
        }}
      />
      <p aria-live="polite">{status}</p>
    </div>
  );
}
