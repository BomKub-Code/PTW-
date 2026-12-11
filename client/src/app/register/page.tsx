import type { Metadata } from "next";
import { RegisterStage } from "@/components/login/register-stage";

export const metadata: Metadata = {
  title: "สมัครสมาชิก | PTW",
};

export default function RegisterPage() {
  return <RegisterStage />;
}
