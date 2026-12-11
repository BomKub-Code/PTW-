import { ContactForm } from "./contact-form";
import { contactInfo, demoPerks } from "./content";
import { Reveal } from "./reveal";

const channels = [
  { label: "อีเมล", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { label: "โทร", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^0-9+]/g, "")}` },
  { label: "LINE", value: contactInfo.line, href: contactInfo.lineUrl },
].filter((channel) => channel.value);

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="text-sm font-medium text-accent">ขอเดโม</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            สนใจใช้ระบบ PTW ในองค์กรของคุณ?
          </h2>
          <p className="mt-4 text-muted">
            ทิ้งข้อมูลไว้ ทีมงานจะติดต่อกลับเพื่อสาธิตระบบกับขั้นตอนงานจริงของคุณ
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {demoPerks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                >
                  <path d="m5 12 5 5L20 7" />
                </svg>
                {perk}
              </li>
            ))}
          </ul>

          {channels.length > 0 && (
            <dl className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm">
              {channels.map((channel) => (
                <div key={channel.label} className="flex gap-3">
                  <dt className="w-14 shrink-0 text-muted">{channel.label}</dt>
                  <dd>
                    <a
                      href={channel.href}
                      className="font-medium text-primary hover:underline"
                    >
                      {channel.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>

        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
