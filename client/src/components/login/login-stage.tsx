"use client";

import Link from "next/link";
import { delay } from "@/components/landing/motion";
import { LoginForm } from "./login-form";
import { useAuthFeedback } from "./use-auth-feedback";

// Circuit traces that draw in around the card; each ends in a node.
const traces = [
  { d: "M0 140 H210 L270 200 H350", end: [350, 200] },
  { d: "M0 620 H150 L230 540 H360", end: [360, 540] },
  { d: "M130 800 V710 L200 640 H300", end: [300, 640] },
  { d: "M1280 170 H1080 L1010 240 H930", end: [930, 240] },
  { d: "M1280 600 H1120 L1050 530 H920", end: [920, 530] },
  { d: "M1160 0 V80 L1090 150 H960", end: [960, 150] },
];

function Circuit() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1280 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className="pointer-events-none absolute inset-0 size-full"
    >
      {traces.map(({ d, end: [x, y] }, i) => (
        <g key={d}>
          <path
            d={d}
            pathLength="100"
            strokeWidth="2"
            className="circuit-trace stroke-border"
            style={delay(i * 140)}
          />
          <path
            d={d}
            pathLength="100"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="0 200"
            className="circuit-signal stroke-accent"
            style={delay(1600 + i * 500)}
          />
          <circle
            cx={x}
            cy={y}
            r="6"
            strokeWidth="2"
            className="circuit-node fill-background stroke-primary"
            style={delay(1400 + i * 300)}
          />
        </g>
      ))}
    </svg>
  );
}

function Lock({ open, failed }: { open: boolean; failed: boolean }) {
  // On success the lock waits for the scan line to finish its pass.
  const wait = open ? "delay-1000 motion-reduce:delay-0" : "";
  return (
    <div
      className={
        "mx-auto flex size-19 items-center justify-center rounded-full text-white transition-colors duration-400 " +
        wait +
        (failed ? " bg-red-700" : open ? " bg-accent" : " bg-primary")
      }
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className="size-10 overflow-visible"
      >
        <path
          d="M15 22V15a9 9 0 0 1 18 0v7"
          className={
            "origin-[33px_22px] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] " +
            wait +
            (open ? " rotate-[28deg]" : "")
          }
        />
        <rect
          x="10"
          y="22"
          width="28"
          height="20"
          rx="5"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    </div>
  );
}

export function LoginStage() {
  const { status, onStatus, shakeClass } = useAuthFeedback();
  const scanning = status === "busy" || status === "success";

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-16">
      <Circuit />

      <div className="card-flip relative w-full max-w-sm">
        <div className={shakeClass}>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-[0_24px_56px_rgba(14,46,32,0.14)] sm:p-8">
            {scanning && (
              <span
                aria-hidden="true"
                data-loop={status === "busy"}
                className="scan-line pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-accent shadow-[0_0_18px_6px_rgba(184,120,31,0.35)]"
              />
            )}

            <Lock open={status === "success"} failed={status === "error"} />

            <div className="mb-6 mt-4 text-center">
              <h1 className="text-3xl font-semibold tracking-tight">
                เข้าสู่ระบบ
              </h1>
              <p className="mt-1 text-sm text-muted">
                ปลดล็อกเพื่อเข้าจัดการใบอนุญาตทำงานของคุณ
              </p>
            </div>

            <LoginForm onStatus={onStatus} />

            <p className="mt-6 text-center text-sm text-muted">
              ยังไม่มีบัญชี?{" "}
              <Link
                href="/register"
                className="font-medium text-accent hover:underline"
              >
                สมัครสมาชิก
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-muted">
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-foreground"
          >
            ← กลับหน้าแรก
          </Link>
        </p>
      </div>
    </main>
  );
}
