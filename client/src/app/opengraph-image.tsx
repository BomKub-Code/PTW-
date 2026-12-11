import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "PTW ระบบจัดการใบอนุญาตทำงานออนไลน์";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The default OG font has no Thai glyphs, so load Kanit from the repo.
// Avoid a tone mark over sara uee (e.g. ยื่น): the renderer drops it.
function font(file: string) {
  return readFile(join(process.cwd(), "src/app/_fonts", file));
}

const steps = ["ส่งคำขอ", "ประเมินความเสี่ยง", "อนุมัติ", "ปิดงาน"];

export default async function OpengraphImage() {
  const [regular, semibold] = await Promise.all([
    font("Kanit-Regular.ttf"),
    font("Kanit-SemiBold.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#eef6f1",
          color: "#0e2e20",
          fontFamily: "Kanit",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#1d6b43",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 32, fontWeight: 600 }}>PTW</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.2 }}>
            ระบบจัดการใบอนุญาตทำงานออนไลน์
          </div>
          <div style={{ fontSize: 32, color: "#4b6b5b" }}>
            ปลอดภัย เป็นระบบ ตรวจสอบย้อนหลังได้ทุกขั้นตอน
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {steps.map((step) => (
            <div
              key={step}
              style={{
                display: "flex",
                padding: "10px 24px",
                borderRadius: 999,
                border: "2px solid #c9ded2",
                background: "#fff",
                fontSize: 24,
              }}
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Kanit", data: regular, weight: 400, style: "normal" },
        { name: "Kanit", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
