// Fixed site data. Section text that admins edit lives in src/lib/page-content.ts.

// Sample data for the hero's illustrative permit card.
export const previewPermit = {
  number: "PTW-0001",
  status: "รออนุมัติ",
  fields: [
    { label: "ประเภทงาน", value: "งานที่ก่อให้เกิดความร้อน" },
    { label: "พื้นที่", value: "อาคารผลิต A" },
  ],
  steps: [
    { title: "ยื่นคำขอ", status: "done" },
    { title: "ประเมินความเสี่ยง", status: "done" },
    { title: "อนุมัติ", status: "current" },
    { title: "ดำเนินงานและปิด", status: "pending" },
  ],
} as const;

// Contact channels in the contact section. Leave a value empty to hide it.
// TODO: ใส่ช่องทางติดต่อจริง
export const contactInfo = {
  email: "",
  phone: "",
  line: "", // e.g. "@ptw"
  lineUrl: "", // e.g. "https://line.me/R/ti/p/@ptw"
};

// Contact channels that have a value, ready to render as links.
export const contactChannels = [
  {
    label: "อีเมล",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    label: "โทร",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/[^0-9+]/g, "")}`,
  },
  {
    label: "LINE",
    value: contactInfo.line,
    // Without a full link, open the LINE ID directly.
    href:
      contactInfo.lineUrl ||
      `https://line.me/R/ti/p/${encodeURIComponent(contactInfo.line)}`,
  },
].filter((channel) => channel.value);

// Shown in the footer and the privacy policy.
// TODO: ใส่ชื่อนิติบุคคลและที่อยู่จริง
export const companyInfo = {
  name: "", // e.g. "บริษัท ตัวอย่าง จำกัด"
  address: "",
  // TODO: อัปเดตวันที่ทุกครั้งที่แก้นโยบายความเป็นส่วนตัว
  privacyUpdated: "11 ธันวาคม 2569",
};

export const companySizes = [
  "น้อยกว่า 50 คน",
  "50–200 คน",
  "201–1,000 คน",
  "มากกว่า 1,000 คน",
];
