import type { Metadata } from "next";
import { LoginStage } from "@/components/login/login-stage";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ",
  robots: { index: false },
};

export default function LoginPage() {
  return <LoginStage />;
}
