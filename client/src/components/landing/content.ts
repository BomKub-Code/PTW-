export const navLinks = [
  { href: "#simulator", label: "ทดลองใช้" },
  { href: "#features", label: "ฟีเจอร์" },
  { href: "#workflow", label: "ขั้นตอน" },
  { href: "#roles", label: "บทบาท" },
  { href: "#contact", label: "ติดต่อ" },
];

export const features = [
  {
    title: "ยื่นคำขอออนไลน์",
    description:
      "กรอกรายละเอียดงาน พื้นที่ และผู้รับผิดชอบในฟอร์มเดียว ลดการใช้กระดาษและการส่งเอกสารซ้ำซ้อน",
  },
  {
    title: "ประเมินความเสี่ยง",
    description:
      "บันทึกการวิเคราะห์อันตรายและมาตรการควบคุมก่อนเริ่มงาน พร้อมตรวจสอบย้อนหลังได้ทุกเมื่อ",
  },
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
    title: "ปิดใบอนุญาต",
    description:
      "ยืนยันการปิดงานและตรวจสอบพื้นที่หลังทำงานเสร็จ เพื่อคืนพื้นที่ให้ระบบอย่างเป็นทางการ",
  },
  {
    title: "ประวัติตรวจสอบได้",
    description:
      "ทุกการเปลี่ยนแปลงถูกบันทึกไว้ เหมาะสำหรับการตรวจประเมินความปลอดภัยและการทบทวนเหตุการณ์",
  },
];

export const steps = [
  {
    title: "ยื่นคำขอ",
    description: "ผู้ปฏิบัติงานกรอกใบขอทำงาน ระบุงาน สถานที่ และช่วงเวลา",
  },
  {
    title: "ประเมินความเสี่ยง",
    description: "ระบุอันตรายและกำหนดมาตรการควบคุมก่อนอนุญาต",
  },
  {
    title: "อนุมัติ",
    description: "ผู้อนุมัติตรวจสอบและลงนามตามลำดับขั้นที่กำหนด",
  },
  {
    title: "ดำเนินงานและปิด",
    description: "ทำงานตามเงื่อนไข เมื่อเสร็จแล้วปิดใบอนุญาตอย่างเป็นทางการ",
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

export const roles = [
  {
    title: "ผู้ขอใบอนุญาต",
    description: "ยื่นคำขอ ติดตามสถานะ และรายงานการปิดงาน",
  },
  {
    title: "ผู้อนุมัติ",
    description: "ตรวจสอบความเสี่ยง กำหนดเงื่อนไข และอนุมัติหรือปฏิเสธคำขอ",
  },
  {
    title: "ผู้ตรวจความปลอดภัย",
    description: "ตรวจสอบพื้นที่ก่อนเริ่มงานและหลังปิดงาน พร้อมดูประวัติย้อนหลัง",
  },
];

// Contact channels in the contact section. Leave a value empty to hide it.
// TODO: ใส่ช่องทางติดต่อจริง
export const contactInfo = {
  email: "",
  phone: "",
  line: "", // e.g. "@ptw"
  lineUrl: "", // e.g. "https://line.me/R/ti/p/@ptw"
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
