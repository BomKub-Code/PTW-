import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  companyInfo,
  contactChannels,
} from "@/components/landing/content";
import { Footer } from "@/components/landing/footer";
import { sectionLinks } from "@/lib/page-content";
import { getPublishedContent } from "@/lib/page-content-server";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว",
  alternates: { canonical: "/privacy" },
};

// TODO: ร่างนี้ครอบคลุมเฉพาะข้อมูลจากฟอร์มขอเดโม ให้ผู้รู้ด้านกฎหมาย (PDPA) ตรวจก่อนเผยแพร่
// และแก้ข้อความใน [วงเล็บเหลี่ยม] ให้ตรงกับการทำงานจริง
const owner = companyInfo.name || "[ชื่อบริษัท]";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="flex flex-col gap-3 text-[15px] font-light leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

export default async function PrivacyPage() {
  const { layout } = await getPublishedContent();

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between px-4 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
            P
          </span>
          <span className="text-base font-semibold tracking-tight">PTW</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
        >
          ← กลับหน้าแรก
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-10 px-4 pb-20 pt-8 sm:px-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            นโยบายความเป็นส่วนตัว
          </h1>
          <p className="text-sm text-muted">
            ปรับปรุงล่าสุด {companyInfo.privacyUpdated}
          </p>
        </div>

        <p className="text-[15px] font-light leading-relaxed text-muted">
          {owner} (&ldquo;เรา&rdquo;) ให้ความสำคัญกับข้อมูลส่วนบุคคลของคุณ
          นโยบายนี้อธิบายว่าเราเก็บ ใช้ และดูแลข้อมูลที่คุณให้ไว้ผ่านเว็บไซต์ PTW
          อย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562
        </p>

        <Section title="ข้อมูลที่เราเก็บ">
          <p>เมื่อคุณส่งแบบฟอร์มขอเดโม เราเก็บข้อมูลต่อไปนี้:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>ชื่อ-นามสกุล</li>
            <li>ชื่อบริษัทหรือหน่วยงาน</li>
            <li>อีเมลที่ทำงานและเบอร์โทร</li>
            <li>ขนาดองค์กรและรายละเอียดที่คุณระบุเพิ่มเติม (ถ้ามี)</li>
          </ul>
        </Section>

        <Section title="เราใช้ข้อมูลเพื่ออะไร">
          <p>
            เราใช้ข้อมูลเพื่อติดต่อกลับ นัดหมาย และสาธิตระบบตามที่คุณร้องขอเท่านั้น
            โดยอาศัยฐานการดำเนินการตามคำขอของคุณก่อนเข้าทำสัญญา
            เราจะไม่ส่งข่าวสารการตลาดหากไม่ได้รับความยินยอมจากคุณ
          </p>
        </Section>

        <Section title="ระยะเวลาเก็บรักษา">
          <p>
            เราเก็บข้อมูลไว้ไม่เกิน [ระยะเวลา เช่น 2 ปี] นับจากการติดต่อครั้งล่าสุด
            หรือจนกว่าคุณจะขอให้ลบ แล้วแต่ว่าอย่างใดถึงก่อน
          </p>
        </Section>

        <Section title="การเปิดเผยข้อมูล">
          <p>
            เราไม่ขายหรือให้เช่าข้อมูลของคุณ ข้อมูลอาจถูกส่งต่อให้ผู้ให้บริการที่ช่วยเราดำเนินงาน
            เช่น [ผู้ให้บริการอีเมลหรือระบบจัดการลูกค้า] ซึ่งต้องดูแลข้อมูลตามมาตรฐานเดียวกับเรา
          </p>
        </Section>

        <Section title="สิทธิของคุณ">
          <p>คุณมีสิทธิตามกฎหมาย ได้แก่</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>ขอเข้าถึงหรือขอรับสำเนาข้อมูลของคุณ</li>
            <li>ขอแก้ไขข้อมูลให้ถูกต้อง</li>
            <li>ขอให้ลบ ระงับการใช้ หรือคัดค้านการใช้ข้อมูล</li>
            <li>ถอนความยินยอมที่เคยให้ไว้</li>
            <li>ร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล</li>
          </ul>
        </Section>

        <Section title="ติดต่อเรา">
          <p>หากต้องการใช้สิทธิหรือมีคำถามเกี่ยวกับนโยบายนี้ ติดต่อ{owner}ได้ที่</p>
          {contactChannels.length > 0 ? (
            <ul className="space-y-1">
              {contactChannels.map((channel) => (
                <li key={channel.label}>
                  {channel.label}:{" "}
                  <a
                    href={channel.href}
                    className="font-medium text-primary hover:underline"
                  >
                    {channel.value}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>[อีเมลหรือช่องทางติดต่อสำหรับเรื่องข้อมูลส่วนบุคคล]</p>
          )}
          {companyInfo.address && <p>{companyInfo.address}</p>}
        </Section>

        <Section title="การเปลี่ยนแปลงนโยบาย">
          <p>
            เราอาจปรับปรุงนโยบายนี้เป็นครั้งคราว
            ฉบับล่าสุดจะแสดงอยู่ที่หน้านี้พร้อมวันที่ปรับปรุง
          </p>
        </Section>
      </main>

      <Footer links={sectionLinks(layout)} />
    </div>
  );
}
