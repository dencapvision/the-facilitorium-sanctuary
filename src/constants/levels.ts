import { Canvas9BoxData, LevelKey } from '@/types';

export interface LevelModule {
  name: string;
  desc: string;
}

export interface LevelScheduleSlot {
  time: string;
  step: string;
  detail: string;
}

export interface AcademyLevel {
  id: LevelKey;
  levelNumber: number;
  badge: string;
  dmf: string;
  title: string;
  thaiTitle: string;
  duration: string;
  target: string;
  outcome: string;
  clo: string;
  priceEarly: string;
  priceStd: string;
  priceEarlyNum: number;
  priceStdNum: number;
  highlight: string;
  b2cHighlights: string[];
  modules: LevelModule[];
  schedule: LevelScheduleSlot[];
}

export const CONTACT_INFO = {
  lineOA: '@denmasterfa',
  lineUrl: 'https://line.me/R/ti/p/@denmasterfa',
  tel: '093-223-5919',
  email: 'dencapvision@gmail.com',
} as const;

export const LEVELS_DATA: AcademyLevel[] = [
  {
    id: 'L1',
    levelNumber: 1,
    badge: 'Level 1 • Foundation',
    dmf: 'DMF: รู้สึก & สัมผัส',
    title: 'Speak with Confidence & Flow',
    thaiTitle: 'ระดับเริ่มต้น: ปลดล็อกความประหม่า สู่พลังการพูดอย่างเป็นธรรมชาติ',
    duration: '1 Day (09.00–16.00 น.)',
    target: 'ผู้เริ่มต้น คนขี้อาย พูดไม่เป็น เรียบเรียงไม่ถูก หรือตื่นเวทีทุกครั้งที่จับไมค์',
    outcome: 'หายประหม่า กล้ายืนหน้าเวที เริ่มต้นพูดได้ใน 10 วินาที และสื่อสารด้วยความเป็นตัวเอง',
    clo: 'ผู้เรียนสามารถปลดล็อกความกลัวการถูกตัดสิน ปรับสภาวะคลื่นสมองให้สงบ และพูดเปิดเวที 10 วินาทีแรกได้อย่างมั่นใจและเป็นธรรมชาติ',
    priceEarly: '4,900 บาท',
    priceStd: '6,900 บาท',
    priceEarlyNum: 4900,
    priceStdNum: 6900,
    highlight: '10-Sec Hook • Shift Focus • Brainwave Reset',
    b2cHighlights: [
      'ปลดล็อกความกลัว 4 ด้าน & Self-Talk Power',
      'สูตรเปิดเวที 10 วินาทีแรก (10-Second Hook)',
      'Brainwave Reset & ภาษากายเปิดกว้าง',
    ],
    modules: [
      { name: '1. Decoding Stage Fear', desc: 'ถอดรหัสความกลัว 4 ด้าน และปรับเสียงในหัวด้วย Self-Talk Power' },
      { name: '2. The 10-Second Hook', desc: 'สูตรเปิดการพูด 10 วินาทีแรก (ทักทาย – บอกเจตนา – บอกประโยชน์)' },
      { name: '3. Body, Voice & Presence', desc: 'การหายใจลึก 3 ครั้ง ยิ้มใน 5 วินาทีแรก สบตา 3 จุด และภาษากายเปิดกว้าง' },
      { name: '4. Simple Structure (3-Point Rule)', desc: 'การจัดระเบียบความคิดแบบ 3 ประเด็น ไม่ให้พูดวนหรือลืมเนื้อหา' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'วงสนทนาปลอดภัย (Safe Circle) & เลือก Oracle Cards แทนความรู้สึก' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'สำรวจความกลัวเวที + ฝึกกฎ Shift Focus & Brainwave Reset' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ฝึกหายใจ คุมโทนเสียง ยิ้ม 5 วินาทีแรก และวางโครง 3-Point Rule' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'ลงเวทีจริงฝึก 10-Second Hook & พูดเรื่องที่ชอบ 1 นาทีพร้อม Positive Feedback' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'สรุปสมการความมั่นใจ + บันทึก AAR Card & แผนฝึกฝน 7 วัน' },
    ],
  },
  {
    id: 'L2',
    levelNumber: 2,
    badge: 'Level 2 • Professional Pitch',
    dmf: 'DMF: เห็น & สัมผัส',
    title: 'Professional Pitch & Persuasive Connection',
    thaiTitle: 'ระดับมืออาชีพ: นำเสนอทรงพลัง สร้างเครือข่าย และปิดดีลด้วยใจ',
    duration: '1 Day (09.00–16.00 น.)',
    target: 'พนักงานขาย นักการตลาด ผู้ประกอบการ หัวหน้าทีม และคนทำงานที่ต้อง Pitch งาน',
    outcome: 'Pitch งานได้คมชัด สร้างคอนเนกชันเชิงลึก และปรับการสื่อสารให้เหมาะกับทุกบริบทธุรกิจ',
    clo: 'ผู้เรียนสามารถวิเคราะห์จิตวิทยาผู้ฟัง ออกแบบโครงสร้างการ Pitch ธุรกิจด้วย 4P และเล่าเรื่อง StorySelling เพื่อสร้างความร่วมมือและปิดดีลได้',
    priceEarly: '7,900 บาท',
    priceStd: '9,900 บาท',
    priceEarlyNum: 7900,
    priceStdNum: 9900,
    highlight: '4P Pitch • StorySelling • Who-Why-What-Obstacle',
    b2cHighlights: [
      'Audience Empathy Mapping (Who-Why-What-Obstacle)',
      'โครงสร้าง 4P Pitch & StorySelling 5 องค์ประกอบ',
      'แข่ง 2-Min Pitch Challenge พร้อม Peer Review',
    ],
    modules: [
      { name: '1. Audience Empathy Mapping', desc: 'อ่านบริบทและความต้องการผู้ฟังด้วยกรอบ Who – Why – What – Obstacle' },
      { name: '2. The 4P Persuasive Pitch', desc: 'โครงสร้างโน้มน้าวใจ: Problem → Promise → Proof → Process' },
      { name: '3. StorySelling 5 Elements', desc: 'เล่าเรื่องจริง 5 องค์ประกอบ (ตัวละคร–ฉาก–ปัญหา–จุดเปลี่ยน–บทเรียน)' },
      { name: '4. Networking & Funnel Questioning', desc: 'เทคนิคตั้งคำถามเปิดพื้นที่และรับมือข้อโต้แย้งทางธุรกิจ' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Business Speed Networking แนะนำตัว 30 วินาทีแบบเน้นคุณค่า' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'วิเคราะห์สาเหตุที่คนฟังไม่อิน & ทำใบงาน Audience Empathy Mapping' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ออกแบบสคริปต์ 4P Pitch Canvas & เทคนิคใช้เสียงเน้นคำ' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'StorySelling จากไพ่ภาพ & แข่ง 2-Min Pitch Challenge' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'สรุป 3 พลัง (ขายได้–สอนเป็น–คนอิน) & Peer Review Start-Stay-Stop' },
    ],
  },
  {
    id: 'L3',
    levelNumber: 3,
    badge: 'Level 3 • Mastery MC & Stage',
    dmf: 'DMF: สัมผัส & สอดคล้อง',
    title: 'Mastery MC & Stage Facilitation',
    thaiTitle: 'ระดับการเป็นพิธีกร: ศิลปะการเป็นพิธีกร นำเสวนา และคุมจังหวะเวที',
    duration: '1 Day (09.00–16.00 น.)',
    target: 'พิธีกรอีเวนต์ ผู้ดำเนินรายการเสวนา ผู้นำประชุม และวิทยากรกระบวนการในองค์กร',
    outcome: 'ดำเนินรายการได้ลื่นไหล นำเสวนา-อภิปรายได้เฉียบคม รับมือสถานการณ์เฉพาะหน้าอย่างมืออาชีพ',
    clo: 'ผู้เรียนสามารถทำหน้าที่ Stage Facilitator ควบคุมจังหวะเวที นำเสวนา-อภิปราย ฟังจับประเด็นคม และแก้ไขสถานการณ์เฉพาะหน้าได้อย่างมืออาชีพ',
    priceEarly: '9,900 บาท',
    priceStd: '12,900 บาท',
    priceEarlyNum: 9900,
    priceStdNum: 12900,
    highlight: 'Stage Facilitator • Deep Listening • Crisis Handling',
    b2cHighlights: [
      'บทบาท Stage Facilitator & การเขียน Cue Sheet',
      'Panel Moderation & Deep Listening จับประเด็นคม',
      'Live Panel Simulation สุ่มการ์ดวิกฤตแก้สด',
    ],
    modules: [
      { name: '1. Role of Stage Facilitator', desc: 'ยกระดับพิธีกรอ่านสคริปต์ สู่ผู้สร้างบรรยากาศ Good Context, Good Energy' },
      { name: '2. Script & Cue Management', desc: 'วางโครงสร้างลำดับพิธีการ เขียนสคริปต์เชื่อมช่วง และคุมเวลาบนเวที' },
      { name: '3. Panel Moderation & Deep Listening', desc: 'นำเสวนา-อภิปราย จับประเด็นคม (Key Extraction) และตั้งคำถามต่อยอด' },
      { name: '4. Improvisation & Crisis Handling', desc: 'แก้ปัญหาเฉพาะหน้าเมื่อคิวรวน ไมค์ดับ หรือวิทยากรพูดเกินเวลา' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Energy Check & Voice Warm-up บริหารลมหายใจและพลังเสียง' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'วิเคราะห์ Announcer vs. Stage Facilitator จากเวทีเสวนาระดับประเทศ' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'เขียน Cue Sheet Template & ฝึก Deep Listening + Funnel Questioning' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'Live Panel Simulation เวทีเสวนาจำลองพร้อมสุ่มการ์ดวิกฤตแก้สด' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'สรุปกฎคุมเวลา-ประเด็น-พลังงาน & ประเมิน 3 มิติหลังเวที' },
    ],
  },
  {
    id: 'L4',
    levelNumber: 4,
    badge: 'Level 4 • Signature & Branding',
    dmf: 'DMF: รู้ & สอดคล้อง',
    title: 'Signature Communication & Personal Branding',
    thaiTitle: 'ระดับเชี่ยวชาญเฉพาะ: สร้างเอกลักษณ์การสื่อสาร ปั้นแบรนด์ และสร้างรายได้',
    duration: '2 Days (09.00–16.00 น.) + 1:1 Coaching',
    target: 'โค้ช ที่ปรึกษา วิทยากรอาชีพ ผู้เชี่ยวชาญเฉพาะด้าน และครีเอเตอร์ (KOL)',
    outcome: 'มีสไตล์การสื่อสารที่เป็นเอกลักษณ์ สร้างแบรนด์บุคคล และต่อยอดเป็นอาชีพ/รายได้ที่ยั่งยืน',
    clo: 'ผู้เรียนสามารถค้นพบ Speaker DNA ออกแบบลายเซ็นการพูด แปลงประสบการณ์เป็นหลักสูตรใน Template 9 ช่อง และจัดทำ Portfolio + Rate Card พร้อมสร้างรายได้',
    priceEarly: '18,900 บาท (รวมโค้ช 1:1)',
    priceStd: '25,000 บาท',
    priceEarlyNum: 18900,
    priceStdNum: 25000,
    highlight: 'Speaker DNA • Template 9 ช่อง • Portfolio & Rate Card',
    b2cHighlights: [
      'ค้นหา Speaker DNA 6 มิติ & Personal Branding',
      'แปลงประสบการณ์เป็นหลักสูตรด้วย Template 9 ช่อง',
      'จัดทำ Portfolio 1 หน้า + Rate Card + โค้ช 1:1',
    ],
    modules: [
      { name: '1. Discovering My Speaker DNA', desc: 'ค้นหา 6 แก่นตัวตน (Passion–Experience–Skills–Character–Story–Impact)' },
      { name: '2. Psychology & Charisma', desc: 'จิตวิทยาการดึงดูดผู้ฟัง การใช้จังหวะเสียง อารมณ์ และเสน่ห์เฉพาะบุคคล' },
      { name: '3. Curriculum Architecture (9 ช่อง)', desc: 'แปลงประสบการณ์เป็นหลักสูตรหรือ Signature Talk ในกระดาษ 1 แผ่น' },
      { name: '4. Monetization & Life Mission', desc: 'ทำ Portfolio 1 หน้า, Rate Card และโมเดลสร้างรายได้ 5 ช่องทาง' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'คำถามสะท้อนคิด 10 Minutes on Stage ค้นหาเรื่องเล่าแห่งชีวิต' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'เติมวงล้อ Speaker DNA Wheel & Pain-Point Matching Model' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'เวิร์กชอปออกแบบหลักสูตร/ทอล์กของตนเองลง Template 9 ช่อง' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'นำเสนอ Signature Talk 5 นาที + ทำ Portfolio & Rate Card Blueprint' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'วางแผน Go-to-Market 30 วัน & นัดหมายโค้ชส่วนตัว 1:1' },
    ],
  },
  {
    id: 'L5',
    levelNumber: 5,
    badge: 'Level 5 • Executive Leadership',
    dmf: 'DMF: ครบวงจรทั้ง 5 มิติ',
    title: 'Executive Leadership Speaking',
    thaiTitle: 'ระดับผู้บริหารองค์กร: การพูดในภาวะผู้นำ สร้างวิสัยทัศน์และวัฒนธรรม',
    duration: '1–2 Days Executive Class',
    target: 'ผู้บริหารระดับสูง (C-Level), ผู้อำนวยการฝ่าย, ผู้จัดการ และหัวหน้างาน',
    outcome: 'จูงใจทีมงาน สั่งงานชัดเจน ขจัดความขัดแย้ง และสื่อสารวิสัยทัศน์เพื่อยกระดับภาพลักษณ์องค์กร',
    clo: 'ผู้บริหารสามารถสื่อสารวิสัยทัศน์ด้วยโครงสร้าง 3P สั่งงานและโค้ชทีมได้อย่างมีพลัง พร้อมใช้ Meaningful Dialogue ขจัดข้อขัดแย้งเพื่อเสริมภาพลักษณ์องค์กร',
    priceEarly: '22,900 บาท',
    priceStd: '29,000 บาท',
    priceEarlyNum: 22900,
    priceStdNum: 29000,
    highlight: '3P Vision • GROW Coaching • Meaningful Dialogue',
    b2cHighlights: [
      'โครงสร้าง 3P Vision & Meaningful Dialogue',
      'จำลองแถลงวิสัยทัศน์ & ไกล่เกลี่ยข้อขัดแย้ง',
      'ตรวจวัดคลื่นสมอง Brainwave Tracker',
    ],
    modules: [
      { name: '1. Executive Presence & Language', desc: 'ความต่างระหว่างภาษาทั่วไปกับภาษาผู้นำที่สร้างความเชื่อมั่นและภาพลักษณ์' },
      { name: '2. Vision & Idea Pitching (3P)', desc: 'สื่อสารวิสัยทัศน์ด้วย Point (ประเด็นชัด) – Proof (หลักฐานแน่น) – Passion (ใจ)' },
      { name: '3. Motivational & Coaching Talk', desc: 'ปลุกพลังทีม Morning Talk และสั่งงานด้วย GROW Coaching Model' },
      { name: '4. Conflict & Difficult Conversations', desc: 'แจ้งข่าวร้ายและขจัดข้อขัดแย้งข้ามสายงานด้วย Meaningful Dialogue' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Executive Safe Space Dialogue แลกเปลี่ยนโจทย์การสื่อสารผู้บริหาร' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'ถอดรหัสภาษาผู้นำ & ความต่างระหว่าง สั่ง – สอน – โค้ช' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ฝึกแถลงวิสัยทัศน์และนโยบายองค์กรด้วย 3P Leadership Canvas' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'Executive Crisis Simulation จำลองแจ้งข่าวร้ายและไกล่เกลี่ยข้อขัดแย้ง' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'ร่าง Statement of Meaning สำหรับสื่อสารกับทีมในสัปดาห์ถัดไป' },
    ],
  },
];

export interface Canvas9BoxField {
  key: keyof Canvas9BoxData;
  boxNumber: number;
  part: 1 | 2;
  label: string;
  thaiLabel: string;
  placeholder: string;
}

export const CANVAS_9_BOX_FIELDS: Canvas9BoxField[] = [
  { key: 'who', boxNumber: 1, part: 1, label: '1. WHO', thaiLabel: 'ผู้ฟังคือใคร', placeholder: 'ระบุกลุ่มผู้ฟัง บทบาท อายุ หรือระดับประสบการณ์...' },
  { key: 'why', boxNumber: 2, part: 1, label: '2. WHY', thaiLabel: 'ปัญหาและความต้องการ', placeholder: 'Pain Point หรือสิ่งที่ผู้ฟังกำลังติดขัดอยู่...' },
  { key: 'what', boxNumber: 3, part: 1, label: '3. WHAT', thaiLabel: 'เป้าหมายหลังจบคลาส', placeholder: 'ผลลัพธ์ที่อยากให้ผู้ฟังทำได้หรือเปลี่ยนแปลงหลังจบ...' },
  { key: 'obstacle', boxNumber: 4, part: 1, label: '4. OBSTACLE', thaiLabel: 'ข้อจำกัด / ความกลัว', placeholder: 'ความกังวล ข้อโต้แย้ง หรือกำแพงในใจของผู้ฟัง...' },
  { key: 'content', boxNumber: 5, part: 2, label: '5. CONTENT', thaiLabel: 'แก่นเนื้อหาหลัก', placeholder: 'ประเด็นสำคัญ 2-3 ข้อที่จะถ่ายทอด...' },
  { key: 'activity', boxNumber: 6, part: 2, label: '6. ACTIVITY', thaiLabel: 'กิจกรรม / เวิร์กชอป', placeholder: 'กิจกรรมลงมือทำหรือ Role-Play ที่ให้ผู้ฟังมีส่วนร่วม...' },
  { key: 'example', boxNumber: 7, part: 2, label: '7. EXAMPLE', thaiLabel: 'เรื่องเล่า / กรณีศึกษา', placeholder: 'Storytelling หรือเคสจริงที่ช่วยให้เห็นภาพ...' },
  { key: 'method', boxNumber: 8, part: 2, label: '8. METHOD', thaiLabel: 'เครื่องมือ / วิธีสอน', placeholder: 'Oracle Cards, Safe Circle, 4P Pitch, Brainwave...' },
  { key: 'evaluation', boxNumber: 9, part: 2, label: '9. EVALUATION', thaiLabel: 'การวัดผล / AAR', placeholder: 'วิธีประเมินผล + ใบงาน AAR + แผน 7-Day Action...' },
];

export const CANVAS_PRESETS: Record<LevelKey, Canvas9BoxData> = {
  L1: {
    who: 'ผู้เริ่มต้นพูดในที่สาธารณะ พนักงานใหม่ หรือคนขี้อายที่ตื่นเวทีง่าย',
    why: 'ใจสั่น กลัวพูดผิด เริ่มต้นไม่ถูก พูดวนไปวนมาจนคนฟังไม่เข้าใจ',
    what: 'กล้ายืนจับไมค์ เปิดการพูดใน 10 วินาทีแรกได้มั่นใจและเป็นธรรมชาติ',
    obstacle: 'กลัวถูกตัดสิน เปรียบเทียบตัวเองกับคนอื่น คิดว่าต้องสมบูรณ์แบบ',
    content: '1) กฎ Shift Focus เปลี่ยนจากฉันเป็นผู้ฟัง 2) สูตรเปิด 10 วินาที 3) โครงสร้าง 3-Point Rule',
    activity: 'วงสนทนาปลอดภัย (Safe Circle) และฝึกเปิดไมค์ 20 วินาทีหน้าห้อง',
    example: 'กรณีศึกษาน้องพู (จากคนขี้อาย สู่ครูสอนศิลปะเยาวชน) และน้องทีม (ช่างภาพ)',
    method: 'Brainwave Reset, Self-Talk Cards และ Positive Feedback Circle',
    evaluation: 'บันทึกคลิปพูด 1 นาที + ใบงาน AAR (What - So What - Now What)',
  },
  L2: {
    who: 'ทีมขาย นักการตลาด เจ้าของธุรกิจ และหัวหน้าโครงการที่ต้อง Pitch งาน',
    why: 'นำเสนอสไลด์ยืดเยื้อ คนฟังไม่อิน ปิดดีลหรือขออนุมัติงบประมาณไม่ผ่าน',
    what: 'Pitch งานได้คมชัดใน 2 นาที เล่าเรื่องจับใจ และสร้างเครือข่ายความร่วมมือได้',
    obstacle: 'กังวลข้อมูลเยอะเกินไป กลัวโดนปฏิเสธ ไม่กล้าถามเจาะลึกความต้องการลูกค้า',
    content: '1) วิเคราะห์ผู้ฟัง Who-Why-What-Obstacle 2) โครงสร้าง 4P Pitch 3) StorySelling 5 องค์ประกอบ',
    activity: 'Business Speed Networking 30 วินาที และแข่ง 2-Min Pitch Challenge',
    example: 'เรื่องเล่าจริงการปิดดีลลูกค้าองค์กรด้วยการเปลี่ยน Pain เป็น Promise',
    method: 'Audience Empathy Mapping, Oracle Cards for Storytelling & Funnel Questioning',
    evaluation: 'คะแนนประเมิน 4P Pitch Score + Peer Review แบบ Start – Stay – Stop',
  },
  L3: {
    who: 'พิธีกรงานอีเวนต์ ผู้ดำเนินรายการเสวนา ผู้นำประชุม และวิทยากรภายในองค์กร',
    why: 'อ่านสคริปต์แข็งทื่อ คุมเวลาไม่อยู่ จับประเด็นวิทยากรไม่ได้ แก้ปัญหาสดไม่ทัน',
    what: 'เป็น Stage Facilitator ที่เชื่อมโยงคนทั้งห้อง คุมจังหวะและนำเสวนาได้อย่างมือโปร',
    obstacle: 'กลัวเดดแอร์บนเวที กลัววิทยากรพูดออกทะเล หรือเกิดเหตุขัดข้องทางเทคนิค',
    content: '1) บทบาท Stage Facilitator 2) การเขียน Cue Script 3) Deep Listening & จับประเด็นคม',
    activity: 'จำลองเวทีเสวนาสด (Live Panel Simulation) และสุ่มการ์ดสถานการณ์วิกฤตแก้สด',
    example: 'คลิปวิเคราะห์พิธีกรเวทีเสวนาระดับประเทศที่เปลี่ยนบรรยากาศตึงเครียดให้ผ่อนคลาย',
    method: 'Stage Simulation, Cue Sheet Design, Deep Listening Drill & Improvisation',
    evaluation: 'MC Observation Checklist + ประเมินตนเอง 3 มิติ (เนื้อหา–การสื่อสาร–การเชื่อมโยง)',
  },
  L4: {
    who: 'โค้ช ที่ปรึกษา วิทยากรอาชีพ ผู้เชี่ยวชาญเฉพาะด้าน และอินฟลูเอนเซอร์ (KOL)',
    why: 'มีความรู้และประสบการณ์สูง แต่ไม่รู้จะปั้นแบรนด์ยังไง ไม่มีหลักสูตรและเรทราคา',
    what: 'ค้นพบ Speaker DNA มีหลักสูตร 9 ช่อง พร้อม Portfolio และ Rate Card สร้างรายได้',
    obstacle: 'คิดว่าตัวเองยังไม่เก่งที่สุด ไม่กล้าตั้งราคาค่าตัว ไม่รู้ช่องทางตลาด',
    content: '1) Speaker DNA 6 มิติ 2) จิตวิทยาเสน่ห์การพูด 3) Template 9 ช่อง 4) รายได้ 5 ช่องทาง',
    activity: 'เติมวงล้อ Speaker DNA Wheel และนำเสนอ Signature Talk 5 นาที',
    example: 'กรณีศึกษาเสี่ยโจ้ (พลิกวิกฤตสู่วิทยากรระดับประเทศ) และโครงสร้างเรทราคาจริง',
    method: '1-on-1 Coaching, Lesson Canvas Design & Personal Brand Positioning',
    evaluation: 'ใบงาน 9 ช่องสมบูรณ์ + Portfolio 1 หน้า + Rate Card พร้อมเสนอขายองค์กร',
  },
  L5: {
    who: 'ผู้บริหารระดับสูง (C-Level) ผู้อำนวยการฝ่าย และหัวหน้าทีมในองค์กร',
    why: 'สั่งงานแล้วทีมไม่เข้าใจ เกิดไซโลข้ามสายงาน ความขัดแย้ง และขาดแรงจูงใจ',
    what: 'สื่อสารวิสัยทัศน์ด้วย 3P จูงใจทีม และคลี่คลายความขัดแย้งด้วย Meaningful Dialogue',
    obstacle: 'กลัวเสียภาพลักษณ์ผู้บริหาร กลัวทีมต่อต้านเวลาสื่อสารนโยบายใหม่หรือข่าวร้าย',
    content: '1) ภาษาผู้นำ & Executive Presence 2) โครงสร้าง 3P Vision 3) GROW Coaching & Dialogue',
    activity: 'จำลองการแถลงวิสัยทัศน์องค์กร และ Role-Play ไกล่เกลี่ยข้อขัดแย้งข้ามฝ่าย',
    example: 'เคสผู้บริหารองค์กรชั้นนำเปลี่ยนการสั่งงานแบบเดิมเป็น Purpose First & 3P',
    method: 'Executive Dialogue, Brainwave Tracker, GROW Simulation & Circle Talk',
    evaluation: 'ร่าง Statement of Meaning + แผน Action Commitment สื่อสารทีมใน 7 วัน',
  },
};

export const DMF_CAP_FIVE_STEP = {
  dmf: [
    { key: 'Feel', label: 'รู้สึก (Feel)', desc: 'สร้างพื้นที่ปลอดภัยทางจิตใจ (Safe Space) ลดความประหม่า' },
    { key: 'See', label: 'เห็น (See)', desc: 'เห็นภาพโครงสร้างการสื่อสารและจิตวิทยาผู้ฟังชัดเจน' },
    { key: 'Touch', label: 'สัมผัส (Touch)', desc: 'ลงมือปฏิบัติจริงบนเวทีจำลองและรับฟีดแบ็กเชิงสร้างสรรค์' },
  ],
  cap: [
    { key: 'C', label: 'Context', desc: 'บริบทและพลังงานของห้องเรียนที่เอื้อต่อการเรียนรู้' },
    { key: 'A', label: 'Activity', desc: 'กระบวนการและกิจกรรมที่กระตุ้นให้เกิดการตื่นรู้' },
    { key: 'P', label: 'Principle', desc: 'หลักการและเครื่องมือที่นำไปใช้ต่อได้ทันทีหลังจบคลาส' },
  ],
  fiveStep: [
    { step: 1, time: '09.00–09.45', name: 'Check-in', desc: 'เปิดใจ สร้าง Safe Circle และตั้งเป้าหมายร่วมกัน' },
    { step: 2, time: '09.45–11.00', name: 'Awareness', desc: 'สำรวจ Mindset และถอดรหัสกรอบคิดสำคัญ' },
    { step: 3, time: '11.00–15.00', name: 'Practice', desc: 'ลงมือฝึกปฏิบัติจริงเข้มข้น (2 รอบ) พร้อมโค้ชชิ่ง' },
    { step: 4, time: '15.00–15.30', name: 'Summary', desc: 'ตกผลึกหลักการและสมการความสำเร็จเฉพาะบุคคล' },
    { step: 5, time: '15.30–16.00', name: 'AAR & Action', desc: 'สะท้อนคิด AAR Card และตั้งพันธสัญญาฝึกฝน 7 วัน' },
  ],
};

export const B2C_BUNDLES = [
  {
    id: 'pathway-1',
    badge: 'Bundle Pathway 1',
    title: 'Confident Communicator (Lv.1 + Lv.2)',
    desc: 'ปูพื้นฐานความมั่นใจ 10 วินาทีแรก ต่อยอดสู่การ Pitch งานและการเล่าเรื่อง StorySelling',
    price: '11,500.-',
    originalPrice: '16,800.-',
    bookingLabel: 'จองแพ็กเกจ Pathway 1: Lv.1 + Lv.2 (11,500.-)',
  },
  {
    id: 'pathway-2',
    badge: 'Bundle Pathway 2',
    title: 'Pro Speaker & MC (Lv.2 + Lv.3 + Lv.4)',
    desc: 'ครบเครื่องสู่อาชีพวิทยากรและพิธีกรมืออาชีพ พร้อมสิทธิ์เข้าร่วมเครือข่าย Facilitator for Thailand',
    price: '32,900.-',
    originalPrice: '47,800.-',
    bookingLabel: 'จองแพ็กเกจ Pathway 2: Lv.2+3+4 (32,900.-)',
  },
  {
    id: 'vip-1on1',
    badge: 'VIP Mentoring',
    title: 'VIP Private Coaching 1:1 กับครูเด่น',
    desc: 'โค้ชเชิงลึก 60–90 นาที สำหรับผู้บริหารหรือวิทยากรที่ต้องการปั้น Keynote / หลักสูตรเร่งด่วน',
    price: '7,500 - 10,000.-',
    subNote: 'แพ็กเกจ 3 ครั้ง: 25,000.-',
    bookingLabel: 'นัดหมาย VIP Private Coaching 1:1 กับครูเด่น',
  },
];

export const B2B_RATE_CARD = [
  {
    type: 'หน่วยงานภาครัฐ / สถาบันการศึกษา',
    halfDay: '15,000 บาท',
    fullDay: '25,000 – 35,000 บาท',
    included: 'ปรับเนื้อหาตามบริบทหน่วยงาน + อุปกรณ์การ์ดกิจกรรม',
    highlight: false,
  },
  {
    type: 'องค์กรเอกชน (Level 1 – Level 3)',
    halfDay: '25,000 บาท',
    fullDay: '45,000 – 55,000 บาท',
    included: 'วิเคราะห์ผู้เรียน Who-Why-What-Obstacle + รายงานสรุปผล',
    highlight: false,
  },
  {
    type: 'องค์กรเอกชน (Level 5: Executive)',
    halfDay: '35,000 บาท',
    fullDay: '65,000 – 90,000 บาท',
    included: 'Tailor-made Case + Brainwave Tracker + Executive Summary',
    highlight: true,
  },
];

export const B2B_PACKAGES = [
  {
    id: 'pkg-a',
    badge: 'Package A • 1 เดือน',
    title: 'Team Communication Booster',
    desc: 'อบรมเชิงปฏิบัติการเต็มวัน 2 รุ่น (เช่น Lv.1 + Lv.2) พร้อมระบบติดตามผล 7-Day Action Commitment เพื่อยกระดับการสื่อสารทั้งทีม',
    price: '85,000 – 110,000 บาท',
    bookingLabel: 'ขอใบเสนอราคา Package A: Team Communication Booster',
    featured: false,
  },
  {
    id: 'pkg-b',
    badge: 'Package B • 2 เดือน',
    title: 'Internal Speaker & Facilitator Academy',
    desc: 'ปั้นวิทยากรและพิธีกรภายในองค์กร (Lv.3 + Lv.4) 3 วันเต็ม + เวิร์กชอปออกแบบหลักสูตร 9 ช่อง + โค้ชชิ่งตรวจการสอนจริง',
    price: '135,000 – 165,000 บาท',
    bookingLabel: 'ขอใบเสนอราคา Package B: Internal Speaker Academy',
    featured: true,
  },
  {
    id: 'pkg-c',
    badge: 'Package C • 3–6 เดือน',
    title: 'Executive & Org Synergy Partner',
    desc: 'สำรวจความพร้อมองค์กร (TNA) + อบรมผู้บริหาร Level 5 + อบรมหัวหน้างาน + โค้ชชิ่งผู้บริหารรายบุคคล 6 ครั้ง',
    price: '250,000 – 450,000 บาท',
    bookingLabel: 'ขอใบเสนอราคา Package C: Executive & Org Synergy Partner',
    featured: false,
  },
];
