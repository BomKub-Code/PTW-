// Content for the approval simulator on the landing page. Demo only, nothing is saved.

export const workTypes = [
  {
    id: "hot-work",
    label: "งานที่ก่อให้เกิดความร้อน",
    controls: [
      "ย้ายวัสดุติดไฟออกจากรัศมี 10 เมตร",
      "เตรียมถังดับเพลิงประจำจุดทำงาน",
      "ตรวจวัดก๊าซไวไฟก่อนเริ่มงาน",
    ],
  },
  {
    id: "confined-space",
    label: "งานในที่อับอากาศ",
    controls: [
      "ตรวจวัดออกซิเจนและก๊าซพิษ",
      "จัดผู้เฝ้าระวังประจำปากทางเข้า",
      "เตรียมอุปกรณ์ช่วยเหลือและกู้ภัย",
    ],
  },
  {
    id: "work-at-height",
    label: "งานบนที่สูง",
    controls: [
      "ตรวจสภาพนั่งร้านก่อนใช้งาน",
      "สวมเข็มขัดนิรภัยแบบเต็มตัว",
      "กั้นพื้นที่ด้านล่างจุดทำงาน",
    ],
  },
  {
    id: "electrical",
    label: "งานไฟฟ้า",
    controls: [
      "ตัดไฟและล็อกเอาต์/แท็กเอาต์",
      "ตรวจสอบว่าไม่มีแรงดันไฟฟ้า",
      "ใช้อุปกรณ์ป้องกันที่เป็นฉนวน",
    ],
  },
] as const;

export type WorkTypeId = (typeof workTypes)[number]["id"];

// One entry per simulator stage; the last one is the finished state.
export const stages = [
  {
    step: "ยื่นคำขอ",
    role: "ผู้ขอใบอนุญาต",
    status: "ฉบับร่าง",
    instruction: "เลือกประเภทงานที่จะทำ แล้วยื่นคำขอใบอนุญาต",
  },
  {
    step: "ประเมินความเสี่ยง",
    role: "ผู้ตรวจความปลอดภัย",
    status: "รอประเมินความเสี่ยง",
    instruction: "ยืนยันมาตรการควบคุมความเสี่ยงให้ครบทุกข้อก่อนส่งต่อ",
  },
  {
    step: "อนุมัติ",
    role: "ผู้อนุมัติ",
    status: "รออนุมัติ",
    instruction: "ตรวจสอบคำขอและผลประเมิน แล้วอนุมัติหรือส่งกลับแก้ไข",
  },
  {
    step: "ดำเนินงานและปิด",
    role: "ผู้ขอใบอนุญาต",
    status: "กำลังดำเนินงาน",
    instruction: "เมื่อทำงานเสร็จและเก็บพื้นที่เรียบร้อย ให้ขอปิดใบอนุญาต",
  },
  {
    step: "เสร็จสิ้น",
    role: "",
    status: "ปิดงานแล้ว",
    instruction: "",
  },
] as const;
