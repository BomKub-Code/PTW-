// Editable content of the home page: what each section says, which sections
// show and in what order. Shared by the site, the admin editor and the server
// actions, so it has no server-only imports.
//
// Each section is described by a spec. The spec drives the admin form, checks
// what editors save, and fills anything missing in stored content from the
// defaults, so the site keeps working when a field is added later.

export const WORK_TYPE_ICONS = [
  { value: "flame", label: "เปลวไฟ" },
  { value: "box", label: "กล่อง / ถัง" },
  { value: "ladder", label: "บันได" },
  { value: "bolt", label: "สายฟ้า" },
  { value: "shovel", label: "พลั่ว" },
  { value: "hook", label: "ตะขอเครน" },
] as const;

export type WorkTypeIcon = (typeof WORK_TYPE_ICONS)[number]["value"];

export type HeroContent = {
  eyebrow: string;
  title: string;
  titleMuted: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
};

export type PainContent = {
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  items: { before: string; after: string }[];
};

export type SimulatorContent = { eyebrow: string; title: string; description: string };

export type AudienceContent = {
  title: string;
  description: string;
  workTypes: { title: string; detail: string; icon: WorkTypeIcon }[];
  industriesTitle: string;
  industries: string[];
};

export type FeaturesContent = {
  title: string;
  description: string;
  items: { title: string; description: string }[];
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  description: string;
  perks: string[];
};

export type SectionContent = {
  hero: HeroContent;
  pain: PainContent;
  simulator: SimulatorContent;
  audience: AudienceContent;
  features: FeaturesContent;
  contact: ContactContent;
};

export type SectionKey = keyof SectionContent;
export type LayoutItem = { key: SectionKey; visible: boolean };
export type PageContent = SectionContent & { layout: LayoutItem[] };

// ---------------------------------------------------------------- specs

export type TextFieldSpec = {
  name: string;
  label: string;
  kind: "text" | "textarea" | "select";
  max: number;
  /** Saving is refused while this is empty. */
  required?: boolean;
  options?: readonly { value: string; label: string }[];
};

/** A list of objects, each with its own fields. */
export type ListFieldSpec = {
  name: string;
  label: string;
  kind: "list";
  itemLabel: string;
  maxItems: number;
  fields: TextFieldSpec[];
};

/** A list of plain strings. */
export type StringsFieldSpec = {
  name: string;
  label: string;
  kind: "strings";
  itemLabel: string;
  maxItems: number;
  max: number;
};

export type FieldSpec = TextFieldSpec | ListFieldSpec | StringsFieldSpec;

export type SectionSpec = {
  key: SectionKey;
  label: string;
  /** Anchor id on the page, and the navbar link to it, if the section has one. */
  anchor?: { id: string; navLabel: string };
  /** Hero stays first, and hero and contact cannot be hidden (the CTAs point at contact). */
  fixed?: boolean;
  hideable: boolean;
  fields: FieldSpec[];
};

const text = (name: string, label: string, max: number, required = true): TextFieldSpec => ({
  name,
  label,
  kind: "text",
  max,
  required,
});
const textarea = (name: string, label: string, max: number, required = true): TextFieldSpec => ({
  name,
  label,
  kind: "textarea",
  max,
  required,
});

export const SECTION_SPECS: SectionSpec[] = [
  {
    key: "hero",
    label: "Hero",
    fixed: true,
    hideable: false,
    fields: [
      text("eyebrow", "ป้ายเล็กด้านบน", 60, false),
      text("title", "หัวข้อหลัก", 80),
      text("titleMuted", "หัวข้อบรรทัดที่สอง (สีจาง)", 80, false),
      textarea("description", "คำบรรยาย", 240),
      text("primaryCta", "ปุ่มหลัก (ไปที่ขอเดโม)", 30),
      text("secondaryCta", "ปุ่มรอง (ไปที่ทดลองใช้)", 30),
    ],
  },
  {
    key: "pain",
    label: "ปัญหาลูกค้า",
    hideable: true,
    fields: [
      text("title", "หัวข้อ", 100),
      textarea("description", "คำบรรยาย", 200, false),
      text("beforeLabel", "หัวคอลัมน์ก่อนใช้", 40),
      text("afterLabel", "หัวคอลัมน์หลังใช้", 40),
      {
        name: "items",
        label: "รายการก่อน / หลัง",
        kind: "list",
        itemLabel: "แถว",
        maxItems: 8,
        fields: [textarea("before", "ก่อนใช้", 160), textarea("after", "หลังใช้", 160)],
      },
    ],
  },
  {
    key: "simulator",
    label: "ตัวจำลองการอนุมัติ",
    anchor: { id: "simulator", navLabel: "ทดลองใช้" },
    hideable: true,
    fields: [
      text("eyebrow", "ป้ายเล็กด้านบน", 60, false),
      text("title", "หัวข้อ", 100),
      textarea("description", "คำบรรยาย", 300, false),
    ],
  },
  {
    key: "audience",
    label: "งานที่รองรับ",
    anchor: { id: "audience", navLabel: "งานที่รองรับ" },
    hideable: true,
    fields: [
      text("title", "หัวข้อ", 100),
      textarea("description", "คำบรรยาย", 200, false),
      {
        name: "workTypes",
        label: "ประเภทงาน",
        kind: "list",
        itemLabel: "ประเภทงาน",
        maxItems: 9,
        fields: [
          text("title", "ชื่อประเภทงาน", 60),
          text("detail", "รายละเอียด", 80, false),
          { name: "icon", label: "ไอคอน", kind: "select", max: 20, required: true, options: WORK_TYPE_ICONS },
        ],
      },
      text("industriesTitle", "หัวข้อกลุ่มอุตสาหกรรม", 100, false),
      { name: "industries", label: "กลุ่มอุตสาหกรรม", kind: "strings", itemLabel: "อุตสาหกรรม", maxItems: 12, max: 40 },
    ],
  },
  {
    key: "features",
    label: "ฟีเจอร์",
    anchor: { id: "features", navLabel: "ฟีเจอร์" },
    hideable: true,
    fields: [
      text("title", "หัวข้อ", 100),
      textarea("description", "คำบรรยาย", 200, false),
      {
        name: "items",
        label: "การ์ดฟีเจอร์",
        kind: "list",
        itemLabel: "การ์ด",
        maxItems: 6,
        fields: [text("title", "ชื่อฟีเจอร์", 60), textarea("description", "คำอธิบาย", 200)],
      },
    ],
  },
  {
    key: "contact",
    label: "ขอเดโม",
    anchor: { id: "contact", navLabel: "ติดต่อ" },
    hideable: false,
    fields: [
      text("eyebrow", "ป้ายเล็กด้านบน", 60, false),
      text("title", "หัวข้อ", 100),
      textarea("description", "คำบรรยาย", 200, false),
      { name: "perks", label: "สิ่งที่ได้รับจากเดโม", kind: "strings", itemLabel: "ข้อ", maxItems: 6, max: 100 },
    ],
  },
];

export const SECTION_KEYS = SECTION_SPECS.map((spec) => spec.key);

export function isSectionKey(value: unknown): value is SectionKey {
  return SECTION_KEYS.includes(value as SectionKey);
}

export function sectionSpec(key: SectionKey): SectionSpec {
  return SECTION_SPECS.find((spec) => spec.key === key)!;
}

// ---------------------------------------------------------------- defaults

export const defaultContent: PageContent = {
  layout: SECTION_KEYS.map((key) => ({ key, visible: true })),
  hero: {
    eyebrow: "Permit to Work Management",
    title: "จัดการใบอนุญาตทำงาน",
    titleMuted: "อย่างปลอดภัยและเป็นระบบ",
    description:
      "ยื่น ประเมิน อนุมัติ และติดตามใบอนุญาตทำงานทุกประเภทได้ในที่เดียว ลดความผิดพลาดจากเอกสาร และตรวจสอบย้อนหลังได้ทุกขั้นตอน",
    primaryCta: "ขอเดโมฟรี",
    secondaryCta: "ลองใช้งานจำลอง",
  },
  pain: {
    title: "ใบอนุญาตกระดาษ ทำให้งานช้าและเสี่ยงกว่าที่คิด",
    description: "ปัญหาที่ทีมความปลอดภัยเจอเกือบทุกวัน และสิ่งที่เปลี่ยนไปเมื่อย้ายมาใช้ระบบ",
    beforeLabel: "ก่อนใช้ (กระดาษ)",
    afterLabel: "หลังใช้ PTW",
    items: [
      {
        before: "ต้องเดินหาหัวหน้าเพื่อขอลายเซ็น งานเริ่มช้า",
        after: "ผู้อนุมัติได้รับคำขอทันที และอนุมัติได้จากมือถือ",
      },
      {
        before: "ใบอนุญาตกระดาษหาย เปียก หรืออ่านลายมือไม่ออก",
        after: "ทุกใบเก็บอยู่ในระบบ อ่านง่าย ครบทุกช่อง",
      },
      {
        before: "ถูกตรวจประเมินแล้วหาเอกสารย้อนหลังไม่เจอ",
        after: "ค้นประวัติใบอนุญาตย้อนหลังได้ในไม่กี่วินาที",
      },
      {
        before: "ไม่รู้ว่าตอนนี้มีงานเสี่ยงอะไรกำลังทำอยู่ที่ไหนบ้าง",
        after: "เห็นสถานะใบอนุญาตทุกพื้นที่ในหน้าเดียว",
      },
    ],
  },
  simulator: {
    eyebrow: "ลองเล่นได้เลย",
    title: "ทดลองอนุมัติใบอนุญาต",
    description:
      "สวมบทบาทผู้ขอใบอนุญาต ผู้ตรวจความปลอดภัย และผู้อนุมัติ แล้วพาใบอนุญาตหนึ่งใบไปตั้งแต่ยื่นคำขอจนปิดงาน เป็นการจำลองเท่านั้น ไม่มีการบันทึกข้อมูลจริง",
  },
  audience: {
    title: "รองรับงานเสี่ยงที่ต้องขออนุญาต",
    description: "ตั้งค่าแบบฟอร์มและขั้นตอนอนุมัติแยกตามประเภทงาน",
    workTypes: [
      { title: "งานที่ก่อให้เกิดความร้อน", detail: "Hot work: เชื่อม ตัด เจียร", icon: "flame" },
      { title: "งานในที่อับอากาศ", detail: "Confined space: ถัง บ่อ ท่อ", icon: "box" },
      { title: "งานบนที่สูง", detail: "Work at height: นั่งร้าน หลังคา", icon: "ladder" },
      { title: "งานไฟฟ้า", detail: "LOTO: ตัดแยกและล็อกพลังงาน", icon: "bolt" },
      { title: "งานขุดเจาะ", detail: "Excavation: ขุดดิน เจาะพื้น", icon: "shovel" },
      { title: "งานยกเคลื่อนย้าย", detail: "Lifting: เครน รอก", icon: "hook" },
    ],
    industriesTitle: "เหมาะกับองค์กรที่มีงานเสี่ยงในพื้นที่ปฏิบัติงาน เช่น",
    industries: [
      "โรงงานผลิต",
      "ปิโตรเคมีและพลังงาน",
      "งานก่อสร้าง",
      "โรงไฟฟ้า",
      "คลังสินค้าและโลจิสติกส์",
      "อาหารและเครื่องดื่ม",
    ],
  },
  features: {
    title: "ทุกอย่างที่ทีมต้องใช้ ในระบบเดียว",
    description:
      "ออกแบบมาเพื่อให้การขอและอนุมัติใบอนุญาตเป็นไปตามมาตรฐานความปลอดภัย โดยไม่ทำให้งานช้าลง",
    items: [
      {
        title: "อนุมัติตามลำดับขั้น",
        description: "ส่งต่อคำขอให้ผู้อนุมัติแต่ละระดับตามสายงาน พร้อมบันทึกผู้อนุมัติและเวลาทุกขั้นตอน",
      },
      {
        title: "ติดตามสถานะแบบเรียลไทม์",
        description: "เห็นสถานะของทุกใบอนุญาตในที่เดียว ทั้งที่รออนุมัติ กำลังดำเนินงาน และปิดงานแล้ว",
      },
      {
        title: "ประวัติตรวจสอบได้",
        description: "ทุกการเปลี่ยนแปลงถูกบันทึกไว้ เหมาะสำหรับการตรวจประเมินความปลอดภัยและการทบทวนเหตุการณ์",
      },
    ],
  },
  contact: {
    eyebrow: "ขอเดโม",
    title: "สนใจใช้ระบบ PTW ในองค์กรของคุณ?",
    description: "ทิ้งข้อมูลไว้ ทีมงานจะติดต่อกลับเพื่อสาธิตระบบกับขั้นตอนงานจริงของคุณ",
    perks: [
      "สาธิตระบบกับขั้นตอนการอนุมัติขององค์กรคุณ",
      "ตอบคำถามเรื่องการตั้งค่าและการเริ่มใช้งาน",
      "ไม่มีค่าใช้จ่ายในการขอเดโม",
    ],
  },
};

// ---------------------------------------------------------------- reading stored content

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Collapses whitespace runs inside a line but keeps line breaks out: one-line text. */
const clean = (value: string) => value.replace(/\s+/g, " ").trim();

function readText(spec: TextFieldSpec, raw: unknown, fallback: string): string {
  if (typeof raw !== "string") return fallback;
  const value = clean(raw).slice(0, spec.max);
  if (spec.kind === "select" && !spec.options?.some((o) => o.value === value)) return fallback;
  if (spec.required && !value) return fallback;
  return value;
}

/** Stored fields that are missing or malformed fall back to the defaults. */
function readSection(spec: SectionSpec, raw: unknown, fallback: Json): Json {
  const source = isObject(raw) ? raw : {};
  const out: Json = {};
  for (const field of spec.fields) {
    const value = source[field.name];
    if (field.kind === "list") {
      out[field.name] = Array.isArray(value)
        ? value.slice(0, field.maxItems).filter(isObject).map((item) => {
            const row: Json = {};
            for (const f of field.fields) row[f.name] = readText(f, item[f.name], "");
            return row;
          }).filter((row) => field.fields.every((f) => !f.required || row[f.name]))
        : fallback[field.name];
    } else if (field.kind === "strings") {
      out[field.name] = Array.isArray(value)
        ? value
            .filter((v): v is string => typeof v === "string")
            .map((v) => clean(v).slice(0, field.max))
            .filter(Boolean)
            .slice(0, field.maxItems)
        : fallback[field.name];
    } else {
      out[field.name] = readText(field, value, fallback[field.name] as string);
    }
  }
  return out;
}

/** Every section once, in the stored order, with new sections added at the end. */
function readLayout(raw: unknown): LayoutItem[] {
  const seen = new Set<SectionKey>();
  const items: LayoutItem[] = [];
  for (const entry of Array.isArray(raw) ? raw : []) {
    if (!isObject(entry) || !isSectionKey(entry.key) || seen.has(entry.key)) continue;
    seen.add(entry.key);
    const spec = sectionSpec(entry.key);
    items.push({ key: entry.key, visible: spec.hideable ? entry.visible !== false : true });
  }
  for (const key of SECTION_KEYS) if (!seen.has(key)) items.push({ key, visible: true });
  // Hero always leads.
  return [...items.filter((i) => sectionSpec(i.key).fixed), ...items.filter((i) => !sectionSpec(i.key).fixed)];
}

/** Turns stored JSON (or nothing) into complete page content. */
export function normalizeContent(raw: unknown): PageContent {
  const source = isObject(raw) ? raw : {};
  const content = { layout: readLayout(source.layout) } as Json;
  for (const spec of SECTION_SPECS) {
    content[spec.key] = readSection(spec, source[spec.key], defaultContent[spec.key] as unknown as Json);
  }
  return content as PageContent;
}

// ---------------------------------------------------------------- checking what editors save

export type SectionCheck = { value: Json; error?: undefined } | { value?: undefined; error: string };

/** Strict check of one section as typed in the editor; the first problem wins. */
export function checkSection(key: SectionKey, raw: unknown): SectionCheck {
  const spec = sectionSpec(key);
  if (!isObject(raw)) return { error: "ข้อมูลไม่ถูกต้อง" };
  const out: Json = {};

  const checkText = (f: TextFieldSpec, value: unknown, where: string): string | { error: string } => {
    const v = typeof value === "string" ? clean(value) : "";
    if (f.required && !v) return { error: `กรุณากรอก${where}` };
    if (v.length > f.max) return { error: `${where}ยาวเกิน ${f.max} ตัวอักษร` };
    if (f.kind === "select" && !f.options?.some((o) => o.value === v)) return { error: `${where}ไม่ถูกต้อง` };
    return v;
  };

  for (const field of spec.fields) {
    const value = raw[field.name];
    if (field.kind === "list" || field.kind === "strings") {
      if (!Array.isArray(value)) return { error: `${field.label}ไม่ถูกต้อง` };
      if (value.length > field.maxItems) return { error: `${field.label}ได้ไม่เกิน ${field.maxItems} ${field.itemLabel}` };
      const rows: unknown[] = [];
      for (const [i, item] of value.entries()) {
        const at = `${field.itemLabel}ที่ ${i + 1}`;
        if (field.kind === "strings") {
          const v = checkText({ name: "", label: "", kind: "text", max: field.max, required: true }, item, `${field.label} ${at}`);
          if (typeof v !== "string") return v;
          rows.push(v);
        } else {
          if (!isObject(item)) return { error: `${field.label} ${at} ไม่ถูกต้อง` };
          const row: Json = {};
          for (const f of field.fields) {
            const v = checkText(f, item[f.name], `${f.label} (${field.label} ${at})`);
            if (typeof v !== "string") return v;
            row[f.name] = v;
          }
          rows.push(row);
        }
      }
      out[field.name] = rows;
    } else {
      const v = checkText(field, value, field.label);
      if (typeof v !== "string") return v;
      out[field.name] = v;
    }
  }
  return { value: out };
}

/** Checks a layout sent by the editor: every section once, hero first, locked ones visible. */
export function checkLayout(raw: unknown): { value: LayoutItem[]; error?: undefined } | { value?: undefined; error: string } {
  if (!Array.isArray(raw) || raw.length !== SECTION_KEYS.length) return { error: "ลำดับ section ไม่ถูกต้อง" };
  const keys = new Set(raw.map((item) => (isObject(item) ? item.key : null)));
  if (keys.size !== SECTION_KEYS.length || !SECTION_KEYS.every((k) => keys.has(k))) {
    return { error: "ลำดับ section ไม่ถูกต้อง" };
  }
  const layout = readLayout(raw);
  return { value: layout };
}

/** True when two contents would render differently. */
export function sameContent(a: PageContent, b: PageContent): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** Navbar and footer links for the visible sections, in page order. */
export function sectionLinks(layout: LayoutItem[]): { href: string; label: string }[] {
  return layout.flatMap(({ key, visible }) => {
    const anchor = sectionSpec(key).anchor;
    return visible && anchor ? [{ href: `#${anchor.id}`, label: anchor.navLabel }] : [];
  });
}
