export const navLinks = [
  { href: "#simulator", label: "ทดลองใช้" },
  { href: "#audience", label: "งานที่รองรับ" },
  { href: "#features", label: "ฟีเจอร์" },
  { href: "#contact", label: "ติดต่อ" },
];

export const features = [
  {
    title: "อนุมัติตามลำดับขั้น",
    description:
      "ส่งต่อคำขอให้ผู้อนุมัติแต่ละระดับตามสายงาน พร้อมบันทึกผู้อนุมัติและเวลาทุกขั้นตอน",
  },
  {
    title: "ติดตามสถานะแบบเรียลไทม์",
    description:
      "เห็นสถานะของทุกใบอนุญาตในที่เดียว ทั้งที่รออนุมัติ กำลังดำเนินงาน และปิดงานแล้ว",
  },
  {
    title: "ประวัติตรวจสอบได้",
    description:
      "ทุกการเปลี่ยนแปลงถูกบันทึกไว้ เหมาะสำหรับการตรวจประเมินความปลอดภัยและการทบทวนเหตุการณ์",
  },
];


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


// Before/after pairs for the pain-points section.
// TODO: ยืนยันว่าแต่ละข้อตรงกับสิ่งที่ระบบทำได้จริง (เช่น อนุมัติผ่านมือถือ)
export const painPoints = [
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
];

// TODO: ยืนยันกลุ่มอุตสาหกรรมเป้าหมาย
export const industries = [
  "โรงงานผลิต",
  "ปิโตรเคมีและพลังงาน",
  "งานก่อสร้าง",
  "โรงไฟฟ้า",
  "คลังสินค้าและโลจิสติกส์",
  "อาหารและเครื่องดื่ม",
];

// TODO: ยืนยันประเภทงานที่ระบบรองรับจริง
export const workTypes = [
  {
    title: "งานที่ก่อให้เกิดความร้อน",
    detail: "Hot work: เชื่อม ตัด เจียร",
    icon: "flame",
  },
  {
    title: "งานในที่อับอากาศ",
    detail: "Confined space: ถัง บ่อ ท่อ",
    icon: "box",
  },
  {
    title: "งานบนที่สูง",
    detail: "Work at height: นั่งร้าน หลังคา",
    icon: "ladder",
  },
  {
    title: "งานไฟฟ้า",
    detail: "LOTO: ตัดแยกและล็อกพลังงาน",
    icon: "bolt",
  },
  {
    title: "งานขุดเจาะ",
    detail: "Excavation: ขุดดิน เจาะพื้น",
    icon: "shovel",
  },
  {
    title: "งานยกเคลื่อนย้าย",
    detail: "Lifting: เครน รอก",
    icon: "hook",
  },
] as const;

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
  { label: "อีเมล", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { label: "โทร", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^0-9+]/g, "")}` },
  {
    label: "LINE",
    value: contactInfo.line,
    // Without a full link, open the LINE ID directly.
    href: contactInfo.lineUrl || `https://line.me/R/ti/p/${encodeURIComponent(contactInfo.line)}`,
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

// What a prospect gets from a demo. Edit to match what the team offers.
export const demoPerks = [
  "สาธิตระบบกับขั้นตอนการอนุมัติขององค์กรคุณ",
  "ตอบคำถามเรื่องการตั้งค่าและการเริ่มใช้งาน",
  "ไม่มีค่าใช้จ่ายในการขอเดโม",
];

export const companySizes = [
  "น้อยกว่า 50 คน",
  "50–200 คน",
  "201–1,000 คน",
  "มากกว่า 1,000 คน",
];
