import { Canvas9BoxData, LevelKey, ProgramTrack } from '@/types';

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
  // Optional fields used by Facilitator 5-Level Track
  capStage?: string;
  assessment?: string;
  certificate?: string;
  priceELearning?: string;
  priceELearningNum?: number;
}

export interface ProgramTrackMeta {
  id: ProgramTrack;
  badge: string;
  title: string;
  thaiTitle: string;
  subtitle: string;
  target: string;
  goal: string;
  frameworks: string[];
}

export const PROGRAM_TRACKS_META: Record<ProgramTrack, ProgramTrackMeta> = {
  communication: {
    id: 'communication',
    badge: 'Track A • Communication Mastery',
    title: 'CAP Communication Mastery Pathway',
    thaiTitle: 'โปรแกรมการสื่อสาร 5 ระดับ',
    subtitle: 'ปลดล็อกความประหม่า สู่การ Pitch พิธีกร แบรนด์บุคคล และภาวะผู้นำระดับผู้บริหาร',
    target: 'นักสื่อสาร, ผู้พูด, ทีมขาย, พิธีกรอีเวนต์, Speaker/KOL และผู้บริหาร (C-Level)',
    goal: 'พัฒนาทักษะการพูด นำเสนอ โน้มน้าว คุมเวที และสื่อสารวิสัยทัศน์ด้วย Human Skills (EQ, Deep Listening, Social Influence)',
    frameworks: ['CAP Theory', 'DMF Framework (5 มิติ)', '5-Step Model (09.00–16.00)', 'Template 9 ช่อง', 'AAR & 7-Day Action'],
  },
  facilitator: {
    id: 'facilitator',
    badge: 'Track B • CAP Vision Academy',
    title: 'CAP Vision Academy (Trainer & Facilitator)',
    thaiTitle: 'โปรแกรมวิทยากรและกระบวนกร 5 ระดับ',
    subtitle: 'เส้นทางปั้นวิทยากร OJT, Active Learning, กระบวนกรมืออาชีพ สู่ Master Facilitator & Master Leader',
    target: 'วิทยากรใหม่/OJT, Internal Trainer, วิทยากรอิสระ/HRD/L&D, กระบวนกร/โค้ช/OD และผู้บริหาร/CEO',
    goal: 'ออกแบบการเรียนรู้และจัดกระบวนการเปลี่ยนแปลงอย่างเป็นระบบ ด้วย CAP + DMF + ADIDS + 4D Model และ Systems Thinking',
    frameworks: ['CAP (Confident–Action–Proactive)', 'DMF Framework', 'ADIDS 5 ขั้น', '4D Model (Discover–Design–Develop–Deliver)', 'Systems Thinking'],
  },
};

export const CONTACT_INFO = {
  lineOA: '@denmasterfa',
  lineUrl: 'https://line.me/R/ti/p/@denmasterfa',
  lineShortUrl: 'https://lin.ee/raRYLmH',
  tel: '093-223-5919',
  email: 'dencapvision@gmail.com',
  instagram: 'https://www.instagram.com/denmasterfa',
  facebook: 'https://www.facebook.com/share/1Z9UxC8iLf/',
  tiktok: 'https://www.tiktok.com/@denmasterfa',
  youtube: 'https://youtube.com/@thecapvision',
  speakerProfile: 'https://capvisionpartner.com/speakers/den-masterfa',
} as const;

export const COMMUNICATION_LEVELS_DATA: AcademyLevel[] = [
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

// Backward-compatible alias for Communication Track
export const LEVELS_DATA: AcademyLevel[] = COMMUNICATION_LEVELS_DATA;

// ============================================================
// Track B: โปรแกรมวิทยากรและกระบวนกร 5 ระดับ (CAP Vision Academy)
// ============================================================

export const FACILITATOR_LEVELS_DATA: AcademyLevel[] = [
  {
    id: 'L1',
    levelNumber: 1,
    badge: 'Level 1 • Basic Trainer',
    capStage: 'C - Confident',
    dmf: 'DMF: รู้สึก & สัมผัส',
    title: 'Basic Trainer: Foundation of Flow',
    thaiTitle: 'หลักสูตรเตรียมวิทยากร: สร้างความมั่นใจและพื้นฐานการถ่ายทอดอย่างเป็นธรรมชาติ',
    duration: '1 Day Hybrid / E-Learning',
    target: 'วิทยากรใหม่, พนักงาน OJT, ผู้ที่ต้องสอนงานหรือถ่ายทอดความรู้หน้าห้องเป็นครั้งแรก',
    outcome: 'ยืนหน้าห้องได้อย่างมั่นใจ ออกแบบช่วงเปิดคลาส 10 วินาทีแรก และจัดโครงสร้างการสอนสั้น 3–10 นาทีได้ชัดเจน',
    clo: 'ผู้เรียนสามารถปลดล็อกความประหม่าหน้าชั้นเรียน ใช้กฎ Shift Focus & 3-Point Structure เพื่อถ่ายทอด Micro-Teaching 3–10 นาทีได้อย่างมั่นใจ',
    priceELearning: '3,900 บาท',
    priceELearningNum: 3900,
    priceEarly: '4,900 บาท',
    priceStd: '6,900 บาท',
    priceEarlyNum: 4900,
    priceStdNum: 6900,
    assessment: 'Micro-Teaching 3–10 นาที + Rubric 4 ด้าน',
    certificate: 'Certificate of Basic Training',
    highlight: 'C-Confident • Micro-Teaching • Rubric 4 ด้าน',
    b2cHighlights: [
      'สร้างความมั่นใจหน้าห้อง & Self-Talk Power',
      'โครงสร้างการสอน OJT และ Micro-Teaching 3–10 นาที',
      'ประเมินผลด้วย Rubric 4 ด้าน → Certificate of Basic Training',
    ],
    modules: [
      { name: '1. Mindset of a Confident Trainer', desc: 'ปลดล็อกความกลัวหน้าห้องเรียนด้วย Brainwave Reset และ Self-Talk Power' },
      { name: '2. 10-Second Opening & Presence', desc: 'สร้างบรรยากาศแรกพบ ภาษากายเปิดกว้าง และการใช้สายตาเชื่อมโยงผู้เรียน' },
      { name: '3. OJT & 3-Point Teaching Flow', desc: 'จัดโครงสร้างการถ่ายทอดแบบ Tell–Show–Do เพื่อสอนงานเข้าใจง่าย' },
      { name: '4. Micro-Teaching & Rubric Feedback', desc: 'ฝึกสอนจริง 3–10 นาที พร้อมประเมิน Rubric 4 ด้าน' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Safe Circle & สำรวจบทบาทวิทยากรผ่าน Oracle Cards' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'ปลดล็อกความกลัวหน้าห้อง + กฎ Shift Focus & Brainwave Reset' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ออกแบบ Micro-Teaching 3–10 นาทีด้วย 3-Point Structure' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'ลงเวทีฝึก Micro-Teaching พร้อม Rubric 4 ด้าน & Positive Feedback' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'สรุปแผนพัฒนาวิทยากร OJT + AAR Card & 7-Day Action Commitment' },
    ],
  },
  {
    id: 'L2',
    levelNumber: 2,
    badge: 'Level 2 • Tactical Trainer',
    capStage: 'A - Action',
    dmf: 'DMF: เห็น & สัมผัส',
    title: 'Tactical Trainer: Active Learning & ADIDS',
    thaiTitle: 'หลักสูตรกระบวนยุทธวิทยากร: ออกแบบการเรียนรู้เชิงรุกด้วย ADIDS 5 ขั้น',
    duration: '1 Day Hybrid / E-Learning',
    target: 'Internal Trainer, วิทยากรประจำองค์กร, HR/L&D และผู้ที่ต้องการเปลี่ยนคลาสบรรยายให้ผู้เรียนมีส่วนร่วม',
    outcome: 'ออกแบบกิจกรรม Ice Breaking, Debriefing และสอนแบบ Active Learning ด้วย ADIDS 5 ขั้นได้ครบวงจร',
    clo: 'ผู้เรียนสามารถประยุกต์ใช้จิตวิทยาผู้ใหญ่ (Adult Learning) และโครงสร้าง ADIDS 5 ขั้น (Activity, Discussion, Input, Deepening, Synthesis) จัด Demo Class ได้จริง',
    priceELearning: '5,900 บาท',
    priceELearningNum: 5900,
    priceEarly: '7,900 บาท',
    priceStd: '9,900 บาท',
    priceEarlyNum: 7900,
    priceStdNum: 9900,
    assessment: 'Demo Class (ADIDS 5 ขั้น)',
    certificate: 'Certificate of Tactical Trainer',
    highlight: 'A-Action • ADIDS 5 ขั้น • Ice Breaking & Debriefing',
    b2cHighlights: [
      'Adult Learning & ADIDS 5 ขั้น (Activity→Synthesis)',
      'เทคนิค Ice Breaking, Debriefing & Funnel Questioning',
      'Demo Class จริง → Certificate of Tactical Trainer',
    ],
    modules: [
      { name: '1. Adult Learning & Engagement Psychology', desc: 'เข้าใจธรรมชาติผู้เรียนวัยทำงาน และวิธีกระตุ้นแรงจูงใจภายใน' },
      { name: '2. ADIDS 5-Step Learning Design', desc: 'Activity → Discussion → Input → Deepening → Synthesis' },
      { name: '3. Ice Breaking, 4P & StorySelling 5D', desc: 'กิจกรรมละลายพฤติกรรมที่มีเป้าหมาย + การเล่าเรื่องเชื่อมบทเรียน' },
      { name: '4. Debriefing & Funnel Questioning', desc: 'สกัดบทเรียนจากกิจกรรมด้วยคำถามทรงพลัง และจัด Demo Class' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Active Check-in & สำรวจ Pain Point ของห้องเรียนแบบบรรยาย' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'เจาะลึก Adult Learning & โครงสร้าง ADIDS 5 ขั้น' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ออกแบบกิจกรรม Ice Breaking + Debriefing และ Funnel Questions' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'Demo Class รายบุคคลตาม ADIDS 5 ขั้น พร้อม Peer Review' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'สรุป Toolkit กระบวนยุทธวิทยากร + Start-Stay-Stop AAR' },
    ],
  },
  {
    id: 'L3',
    levelNumber: 3,
    badge: 'Level 3 • Professional Trainer',
    capStage: 'P - Proactive',
    dmf: 'DMF: สัมผัส & สอดคล้อง',
    title: 'Professional Trainer: Curriculum & Mastery',
    thaiTitle: 'หลักสูตรวิทยากรมืออาชีพ: ออกแบบหลักสูตร 4D, Template 9 ช่อง & ประเมินผล',
    duration: '1–2 Days Hybrid / E-Learning',
    target: 'วิทยากรอิสระ, HRD / L&D Specialist, ที่ปรึกษา และผู้ที่ต้องการออกแบบหลักสูตรมาตรฐานสากล',
    outcome: 'วิเคราะห์ TNA ออกแบบหลักสูตรด้วย 4D Model & Template 9 ช่อง รับมือผู้เรียนที่ท้าทาย และประเมินผล Kirkpatrick ได้',
    clo: 'ผู้เรียนสามารถวิเคราะห์ TNA ออกแบบหลักสูตรครบวงจรด้วย 4D Model และ Template 9 ช่อง จัดทำ Teaching Simulation 15 นาที และ Portfolio มืออาชีพได้',
    priceELearning: '7,900 บาท',
    priceELearningNum: 7900,
    priceEarly: '9,900 บาท',
    priceStd: '12,900 บาท',
    priceEarlyNum: 9900,
    priceStdNum: 12900,
    assessment: 'Teaching Simulation 15 นาที & Portfolio',
    certificate: 'Professional Trainer Certification',
    highlight: 'P-Proactive • TNA & 4D Model • Template 9 ช่อง • Kirkpatrick',
    b2cHighlights: [
      'TNA & 4D Model (Discover–Design–Develop–Deliver)',
      'Template 9 ช่อง, Visual Thinking & Kirkpatrick Evaluation',
      'Teaching Simulation 15 นาที → Professional Trainer Certification',
    ],
    modules: [
      { name: '1. TNA & 4D Curriculum Architecture', desc: 'วิเคราะห์ความต้องการฝึกอบรม (TNA) และออกแบบหลักสูตรด้วย 4D Model' },
      { name: '2. Template 9 ช่อง & ADIDS Integration', desc: 'วางโครงสร้างหลักสูตรใน 1 หน้า และผสาน Storytelling + Visual Thinking' },
      { name: '3. Managing Difficult Participants', desc: 'จิตวิทยาการรับมือผู้เรียนที่เงียบ ต่อต้าน หรือท้าทายบนเวที' },
      { name: '4. Kirkpatrick Evaluation & Simulation', desc: 'วัดผล 4 ระดับ และสอบ Teaching Simulation 15 นาที + Portfolio' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Trainer Identity Check & ตั้งโจทย์หลักสูตรที่ต้องการสร้าง' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'TNA + 4D Model + แนวคิดการวัดผล Kirkpatrick 4 ระดับ' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'เวิร์กชอป Template 9 ช่อง + Visual Thinking & Difficult Learner Cases' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'Teaching Simulation 15 นาทีต่อหน้าคณะกรรมการ + Rubric ประเมินผล' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'สรุป Portfolio วิทยากร & 7-Day Action Commitment' },
    ],
  },
  {
    id: 'L4',
    levelNumber: 4,
    badge: 'Level 4 • Master Facilitator',
    capStage: 'DMF Mastery',
    dmf: 'DMF: รู้ & สอดคล้อง',
    title: 'Master Facilitator: Transformative Flow',
    thaiTitle: 'หลักสูตร Master Facilitator: อำนวยกระบวนการเปลี่ยนแปลง วงสุนทรียสนทนา & Speaker DNA',
    duration: '2 Days Hybrid + 1:1 Coaching (60 นาที)',
    target: 'กระบวนกร, โค้ช, ที่ปรึกษา OD, วิทยากรอาวุโส และผู้นำการเปลี่ยนแปลงในองค์กร',
    outcome: 'สร้าง Psychological Safety อ่าน Group Dynamics ใช้ Deep Listening, Circle Dialogue และค้นพบ Speaker DNA 6D',
    clo: 'ผู้เรียนสามารถอำนวยกระบวนการเปลี่ยนแปลง (Transformative Facilitation) ด้วย Psychological Safety, Powerful Questioning, Circle Dialogue และผ่าน Showcase 5 นาที + 360° Live Rubric',
    priceEarly: '18,900 บาท (รวมโค้ช 1:1)',
    priceStd: '25,000 บาท',
    priceEarlyNum: 18900,
    priceStdNum: 25000,
    assessment: 'Showcase 5 นาที & 360° Live Rubric',
    certificate: 'Master Facilitator License',
    highlight: 'DMF Mastery • Psychological Safety • Circle Dialogue • Speaker DNA 6D',
    b2cHighlights: [
      'Psychological Safety & Group Dynamics Mastery',
      'Powerful Questioning, Deep Listening & Circle Dialogue',
      'Showcase 5 นาที & 360° Live Rubric → Master Facilitator License',
    ],
    modules: [
      { name: '1. Psychological Safety & Group Dynamics', desc: 'สร้างพื้นที่ปลอดภัยทางจิตใจและอ่านพลังงานกลุ่มแบบ Real-time' },
      { name: '2. Deep Listening & Powerful Questioning', desc: 'ฟังอย่างลึกซึ้งและตั้งคำถามปลดล็อกระดับตัวตน' },
      { name: '3. Circle Dialogue & Transformative Flow', desc: 'ออกแบบวงสุนทรียสนทนาเพื่อคลี่คลายปมและสร้างฉันทามติ' },
      { name: '4. Speaker DNA 6D & 360° Live Showcase', desc: 'ค้นพบเอกลักษณ์กระบวนกร + Showcase 5 นาที + โค้ชชิ่ง 1:1 (60 นาที)' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Circle Dialogue & Oracle Cards ค้นหาแก่นแท้ของกระบวนกร' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'Psychological Safety, Group Dynamics & Speaker DNA 6 มิติ' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ฝึก Powerful Questioning & ดำเนินการวงสุนทรียสนทนา' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'Showcase 5 นาที + ประเมิน 360° Live Rubric จากโค้ชและเพื่อนร่วมรุ่น' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'วางแผนเส้นทาง Master Facilitator & นัดหมายโค้ช 1:1 (60 นาที)' },
    ],
  },
  {
    id: 'L5',
    levelNumber: 5,
    badge: 'Level 5 • Master Leader',
    capStage: 'Systems Thinking',
    dmf: 'DMF: ครบวงจรทั้ง 5 มิติ',
    title: 'Master Leader: Executive Facilitation & Strategic Alignment',
    thaiTitle: 'หลักสูตร Master Leader: ผู้นำกระบวนกรเชิงกลยุทธ์และโครงการ 60 วัน',
    duration: 'Executive Class (จำกัด 12 ท่าน) + 60-Day Impact Project',
    target: 'ผู้บริหารระดับสูง, CEO, ผู้อำนวยการฝ่าย, Head of HR/OD และผู้นำการเปลี่ยนผ่านองค์กร',
    outcome: 'ผสาน Systems Thinking, 4D Model, 3P Vision, GROW Coaching และ Meaningful Dialogue เพื่อขับเคลื่อน Strategic Impact Project 60 วัน',
    clo: 'ผู้บริหารสามารถนำกระบวนการระดับองค์กรด้วย Systems Thinking, 3P Vision, GROW Coaching และ Meaningful Dialogue พร้อมส่งมอบ 60-Day Strategic Impact Project ได้สำเร็จ',
    priceEarly: '35,000 บาท',
    priceStd: '45,000 บาท',
    priceEarlyNum: 35000,
    priceStdNum: 45000,
    assessment: '60-Day Strategic Impact Project',
    certificate: 'Certified Master Leader Credentials',
    highlight: 'Systems Thinking • 3P Vision • GROW • 60-Day Impact Project',
    b2cHighlights: [
      'Systems Thinking + 4D Model สำหรับผู้นำระดับองค์กร',
      '3P Vision, GROW Coaching & Meaningful Dialogue',
      '60-Day Strategic Impact Project → Certified Master Leader',
    ],
    modules: [
      { name: '1. Systems Thinking & Executive Facilitation', desc: 'มองภาพระบบทั้งองค์กรและบทบาทผู้นำในฐานะ Chief Facilitator' },
      { name: '2. 3P Vision & Strategic Alignment', desc: 'สื่อสารวิสัยทัศน์ (Point–Proof–Passion) เชื่อมคนทั้งองค์กรสู่เป้าหมายเดียว' },
      { name: '3. GROW Coaching & Meaningful Dialogue', desc: 'โค้ชผู้บริหารและคลี่คลายความขัดแย้งเชิงกลยุทธ์อย่างสร้างสรรค์' },
      { name: '4. 60-Day Strategic Impact Project', desc: 'ออกแบบและลงมือทำโครงการเปลี่ยนแปลงจริงในองค์กรตลอด 60 วัน' },
    ],
    schedule: [
      { time: '09.00–09.45', step: '1. Check-in', detail: 'Executive Safe Space & โจทย์เชิงระบบขององค์กร' },
      { time: '09.45–11.00', step: '2. Awareness', detail: 'Systems Thinking & 4D Model สำหรับการนำการเปลี่ยนแปลง' },
      { time: '11.00–12.00', step: '3. Practice (1)', detail: 'ออกแบบ 3P Vision & วงสนทนา Meaningful Dialogue' },
      { time: '13.00–15.00', step: '3. Practice (2)', detail: 'GROW Executive Coaching Lab & ร่าง 60-Day Strategic Impact Project' },
      { time: '15.00–16.00', step: '4–5. Summary & AAR', detail: 'พันธสัญญาผู้นำ & แผนติดตามผล 60 วันกับ Master Coach' },
    ],
  },
];

export const DUAL_LEARNING_PATHS = [
  {
    id: 'hybrid',
    badge: 'Path A • Hybrid Mastery',
    title: 'Hybrid Mastery (Web App + Live Workshop + 1:1)',
    desc: 'เรียนรู้บทเรียนล่วงหน้าผ่าน FA-OS Web App + ลงมือปฏิบัติจริงใน Live Workshop กับครูเด่น + โค้ชชิ่ง 1:1 (L4–L5)',
    highlights: ['Live Practice & 360° Feedback', 'อุปกรณ์การ์ดและเวิร์กชอปจริง', 'เชื่อมต่อเครือข่ายวิทยากรและผู้บริหาร'],
  },
  {
    id: 'elearning',
    badge: 'Path B • 100% Self-Paced',
    title: '100% Self-Paced E-Learning (Smart Content Locker)',
    desc: 'เรียนออนไลน์ยืดหยุ่นได้ทุกที่ผ่าน Smart Content Locker + ส่งคลิปฝึกสอน (Video Submission) + รับ Rubric Feedback และ Automated E-Certificate',
    highlights: ['Smart Content Locker 24/7', 'Video Submission + Rubric Feedback', 'Automated E-Certificate เมื่อผ่านเกณฑ์'],
  },
];

export const FACILITATOR_B2C_BUNDLES = [
  {
    id: 'fac-all-access',
    badge: 'Best Value • All-Access L1–L4',
    title: 'All-Access Mastery Bundle (Level 1 – Level 4)',
    desc: 'ครบทุกขั้นตั้งแต่ Basic Trainer → Tactical (ADIDS) → Professional (4D/9-Box) → Master Facilitator License พร้อมโค้ช 1:1',
    price: '34,900.-',
    originalPrice: '54,700.-',
    bookingLabel: 'จอง All-Access Mastery Bundle (L1–L4: 34,900.-)',
  },
];

export const FACILITATOR_SUBSCRIPTIONS = [
  {
    id: 'std-member',
    name: 'Standard Member',
    price: '990 บาท/เดือน',
    desc: 'เข้าถึงคลังเครื่องมือ FA-OS, Template 9 ช่อง, AAR Card และบทเรียนพื้นฐานใน Learning Palace',
    bookingLabel: 'สมัคร Web App Subscription: Standard Member (990/เดือน)',
  },
  {
    id: 'pro-facilitator',
    name: 'Pro Facilitator Member',
    price: '4,900 บาท/เดือน',
    desc: 'สิทธิ์เต็มระบบ FA-OS, คลัง ADIDS & 4D Templates, AI Session Designer, Community PLC และ Group Coaching รายเดือน',
    bookingLabel: 'สมัคร Web App Subscription: Pro Facilitator Member (4,900/เดือน)',
  },
];

export const PHYSICAL_TOOLS = [
  {
    id: 'selftalk-cards',
    name: 'Self-Talk Cards',
    price: '890 บาท',
    desc: 'สำรับการ์ดปรับเสียงในหัวและเสริมพลังความมั่นใจก่อนขึ้นเวที',
    bookingLabel: 'สั่งซื้อ Self-Talk Cards (890.-)',
  },
  {
    id: 'oracle-cards',
    name: 'Oracle Facilitator Cards',
    price: '1,290 บาท',
    desc: 'สำรับไพ่ภาพสะท้อนคิดสำหรับ Check-in, Debriefing และ Circle Dialogue',
    bookingLabel: 'สั่งซื้อ Oracle Facilitator Cards (1,290.-)',
  },
  {
    id: 'notebook-9box',
    name: 'สมุด Template 9 ช่อง',
    price: '590 บาท',
    desc: 'สมุดออกแบบหลักสูตรและกระบวนการสอนพกพา พร้อมกรอบ Who-Why-What-Obstacle',
    bookingLabel: 'สั่งซื้อสมุด Template 9 ช่อง (590.-)',
  },
];

export const FACILITATOR_B2B_PACKAGES = [
  {
    id: 'fac-pkg-a',
    badge: 'Package A • Team Booster',
    title: 'Team Communication & Presentation Booster',
    desc: 'ยกระดับการสื่อสารและการนำเสนอทั้งทีม พร้อมระบบติดตามผล 7-Day Action Commitment และเครื่องมือ FA-OS',
    price: '95,000 – 120,000 บาท',
    bookingLabel: 'ขอใบเสนอราคา Facilitator Pkg A: Team Communication & Presentation Booster',
    featured: false,
  },
  {
    id: 'fac-pkg-b',
    badge: 'Package B • Internal Academy',
    title: 'Internal Trainer & Facilitator Academy',
    desc: 'ปั้นวิทยากรและกระบวนกรภายในองค์กร (ADIDS + 4D + Template 9 ช่อง) พร้อม Rubric ตรวจการสอนจริงและใบรับรอง',
    price: '150,000 – 220,000 บาท',
    bookingLabel: 'ขอใบเสนอราคา Facilitator Pkg B: Internal Trainer & Facilitator Academy',
    featured: true,
  },
  {
    id: 'fac-pkg-c',
    badge: 'Package C • Annual Partner',
    title: 'Organizational Transformation & Master Leader Partner',
    desc: 'พันธมิตรเปลี่ยนผ่านวัฒนธรรมองค์กรรายปี (TNA + Master Facilitator + Master Leader 60-Day Impact Project + Web App องค์กร)',
    price: '350,000 – 750,000 บาท/ปี',
    bookingLabel: 'ขอใบเสนอราคา Facilitator Pkg C: Organizational Transformation Partner',
    featured: false,
  },
];

export const FACILITATOR_CANVAS_PRESETS: Record<LevelKey, Canvas9BoxData> = {
  L1: {
    who: 'วิทยากรใหม่ พนักงาน OJT หรือหัวหน้างานที่ต้องสอนงานหน้าห้องครั้งแรก',
    why: 'ตื่นเวที เรียบเรียงลำดับการสอนไม่ถูก ผู้เรียนฟังแล้วไม่เข้าใจขั้นตอน',
    what: 'สอน Micro-Teaching 3–10 นาทีได้อย่างมั่นใจ เป็นธรรมชาติ และผู้เรียนทำตามได้จริง',
    obstacle: 'กลัวสอนผิด กลัวถูกผู้เรียนถามแล้วตอบไม่ได้ คิดว่าต้องพูดเก่งถึงจะสอนได้',
    content: '1) Self-Talk Power 2) 10-Second Opening 3) โครงสร้างสอนงาน Tell–Show–Do (3-Point Rule)',
    activity: 'Safe Circle เปิดใจ + ฝึกสอน Micro-Teaching 3–10 นาทีหน้าห้อง',
    example: 'กรณีศึกษาพี่เลี้ยง OJT ที่เปลี่ยนจากอ่านคู่มือมาใช้ Tell–Show–Do จนพนักงานใหม่ทำงานเป็นใน 1 วัน',
    method: 'Brainwave Reset, Oracle Cards Check-in และ Rubric 4 ด้าน',
    evaluation: 'ประเมิน Micro-Teaching ด้วย Rubric 4 ด้าน → Certificate of Basic Training',
  },
  L2: {
    who: 'Internal Trainer, HR/L&D และวิทยากรที่ต้องการเปลี่ยนคลาสบรรยายเป็น Active Learning',
    why: 'ผู้เรียนนั่งเงียบ เล่นมือถือ ขาดการมีส่วนร่วม และจำเนื้อหาหลังจบคลาสไม่ได้',
    what: 'ออกแบบคลาสด้วย ADIDS 5 ขั้น และใช้ Ice Breaking + Debriefing สร้างการเรียนรู้เชิงรุกได้',
    obstacle: 'กังวลว่าจัดกิจกรรมแล้วคุมเวลาไม่ได้ หรือผู้ใหญ่จะไม่อยากเล่นกิจกรรม',
    content: '1) Adult Learning Psychology 2) ADIDS 5 ขั้น 3) Ice Breaking & Debriefing 4) Funnel Questioning',
    activity: 'จำลองจัดกิจกรรมละลายพฤติกรรม + สอบ Demo Class ตามโครงสร้าง ADIDS',
    example: 'ตัวอย่างเปลี่ยนสไลด์บรรยาย 60 นาที เป็นวงกิจกรรม ADIDS 30 นาทีที่ได้ผลลัพธ์ลึกกว่า',
    method: 'ADIDS Canvas, StorySelling 5D, Funnel Questioning และ Peer Review',
    evaluation: 'Demo Class ADIDS 5 ขั้น + Start-Stay-Stop AAR → Certificate of Tactical Trainer',
  },
  L3: {
    who: 'วิทยากรอิสระ, HRD/L&D Specialist และผู้ที่ต้องออกแบบหลักสูตรระดับองค์กร',
    why: 'มีประสบการณ์สอนแต่หลักสูตรไม่เป็นระบบ วัดผล ROI/Kirkpatrick ไม่ได้ และรับมือผู้เรียนยากๆ ไม่ทัน',
    what: 'วิเคราะห์ TNA ออกแบบหลักสูตรด้วย 4D Model + Template 9 ช่อง และสอน Simulation 15 นาทีได้มาตรฐาน',
    obstacle: 'ติดกับดักเนื้อหาเยอะเกินไป ไม่รู้วิธีสกัด Pain Point จาก TNA หรือกลัวผู้เรียนที่ต่อต้าน',
    content: '1) TNA & 4D Model 2) Template 9 ช่อง 3) Visual Thinking 4) Difficult Participants & Kirkpatrick',
    activity: 'เวิร์กชอปเขียน Template 9 ช่อง + สอบ Teaching Simulation 15 นาที',
    example: 'เคสหลักสูตร Internal Trainer ที่ออกแบบจาก TNA จริงจนวัดผล Kirkpatrick Level 3 ได้',
    method: '4D Curriculum Blueprint, Template 9 ช่อง, Role-Play รับมือผู้เรียนท้าทาย',
    evaluation: 'Teaching Simulation 15 นาที + Portfolio → Professional Trainer Certification',
  },
  L4: {
    who: 'กระบวนกร, โค้ช, ที่ปรึกษา OD และวิทยากรอาวุโสที่ต้องการสร้าง Transformative Flow',
    why: 'สอนความรู้ได้แต่ยังไม่เกิดการเปลี่ยนแปลงระดับ Mindset และยังหา Speaker DNA ของตัวเองไม่เจอ',
    what: 'สร้าง Psychological Safety นำ Circle Dialogue และมี Master Facilitator Showcase เป็นเอกลักษณ์',
    obstacle: 'เผลอเข้าไปตัดสินหรือรีบเฉลยคำตอบแทนผู้เรียน จนพื้นที่ไม่ปลอดภัยพอสำหรับการเปิดใจ',
    content: '1) Psychological Safety 2) Group Dynamics 3) Deep Listening & Circle Dialogue 4) Speaker DNA 6D',
    activity: 'ดำเนินการวงสุนทรียสนทนา (Circle Dialogue) + Showcase 5 นาที',
    example: 'กรณีศึกษาการคลี่คลายปมความขัดแย้งในทีมด้วยวง Circle Dialogue และคำถามปลายเปิด',
    method: 'Circle Dialogue, Powerful Questioning, 360° Live Rubric และ 1:1 Coaching',
    evaluation: 'Showcase 5 นาที & 360° Live Rubric → Master Facilitator License',
  },
  L5: {
    who: 'ผู้บริหารระดับสูง (CEO / C-Level), Head of HR/OD และผู้นำการเปลี่ยนผ่านองค์กร',
    why: 'องค์กรขับเคลื่อนกลยุทธ์ไม่ไปในทิศทางเดียวกัน เกิดไซโล และขาดผู้นำที่อำนวยการเปลี่ยนแปลงเป็น',
    what: 'ประยุกต์ Systems Thinking, 4D Model, 3P Vision และ Meaningful Dialogue ขับเคลื่อนโปรเจกต์ 60 วัน',
    obstacle: 'วัฒนธรรมสั่งการแบบ Top-Down เดิมทำให้ทีมไม่กล้าแสดงความเห็นและไม่รับผิดชอบร่วมกัน',
    content: '1) Systems Thinking 2) 3P Vision Alignment 3) GROW Executive Coaching 4) Meaningful Dialogue',
    activity: 'Executive Dialogue Lab + ออกแบบ 60-Day Strategic Impact Project',
    example: 'เคส CEO ใช้ Meaningful Dialogue และ 3P Vision ลดไซโลข้ามสายงานได้ภายใน 60 วัน',
    method: 'Systems Mapping, GROW Coaching Simulation, 3P Canvas และ Executive Follow-up',
    evaluation: 'ส่งมอบ 60-Day Strategic Impact Project → Certified Master Leader Credentials',
  },
};

// ============================================================
// Kru Den Masterfa Philosophy & Core Pillars
// ============================================================

export const MASTER_FA_PHILOSOPHY = {
  title: 'ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา)',
  role: 'นักออกแบบการเรียนรู้เพื่อการเปลี่ยนแปลง',
  coreBelief:
    'การพัฒนาคนที่ดี ไม่ควรจบเพียง “การจัดอบรม” แต่ควรเริ่มจาก เข้าใจคน → เข้าใจปัญหา → ออกแบบการเรียนรู้ → ทดลองใช้ → ทบทวน → สร้างการเปลี่ยนแปลง',
  vision:
    'สร้างการเรียนรู้ที่ทำให้ “คนเปลี่ยนแปลงได้จริง” และนำไปสู่การเติบโตของทีมและองค์กรอย่างยั่งยืน',
  mission:
    'ให้คำปรึกษา พัฒนาคน ออกแบบการเรียนรู้ และสร้างระบบการสื่อสารในองค์กร',
  disciplines: [
    'Human Psychology',
    'Human Communication',
    'Transformative Learning',
    'Facilitation & Coaching',
    'People & Organizational Development',
    'AI & Future Skills',
  ],
  pillars: [
    {
      code: '01 | CONSULTATION',
      title: 'เข้าใจรากปัญหาและบริบทจริงขององค์กร',
      tagline: 'เริ่มจากการฟังและวินิจฉัย ก่อนออกแบบคำตอบ',
      desc: 'วิเคราะห์โจทย์จริงของผู้นำ ทีม และวัฒนธรรมองค์กร เพื่อระบุ Pain Point และจุดคานงัดที่สร้างผลลัพธ์ได้สูงสุด',
    },
    {
      code: '02 | PEOPLE DEVELOPMENT',
      title: 'พัฒนาศักยภาพคนจากภายในสู่พฤติกรรมจริง',
      tagline: 'ไม่ใช่แค่รู้ แต่ทำได้และอยากทำต่อเนื่อง',
      desc: 'ยกระดับ Mindset ความมั่นใจ และทักษะการทำงานร่วมกันผ่านการโค้ชและกระบวนการเรียนรู้ที่เคารพตัวตนของผู้เรียน',
    },
    {
      code: '03 | LEARNING DESIGN',
      title: 'ออกแบบสถาปัตยกรรมการเรียนรู้ที่เปลี่ยนคนได้จริง',
      tagline: 'Tailor-Made Design ด้วย CAP × DMF × ADIDS × 4D',
      desc: 'เปลี่ยนห้องเรียนจากการบรรยายทางเดียวเป็นประสบการณ์ที่ปลอดภัย มีส่วนร่วม และวัดผลการเปลี่ยนแปลงได้จริง',
    },
    {
      code: '04 | HUMAN COMMUNICATION',
      title: 'สร้างระบบการสื่อสารที่เชื่อมใจและลดความขัดแย้ง',
      tagline: 'ฟังลึก พูดชัด นำเสวนาเป็น และสื่อสารวิสัยทัศน์มีพลัง',
      desc: 'พัฒนาทักษะการพูด นำเสนอ พิธีกร และ Meaningful Dialogue เพื่อให้คนในองค์กรสื่อสารอย่างเข้าใจและไว้ใจกัน',
    },
    {
      code: '05 | ORGANIZATION TRANSFORMATION',
      title: 'ต่อยอดสู่การเปลี่ยนแปลงวัฒนธรรมและผลลัพธ์องค์กร',
      tagline: 'ติดตามผล 7 วัน – 60 วัน จนเกิดระบบนิเวศการเรียนรู้',
      desc: 'เชื่อมโยงโครงการฝึกอบรมเข้ากับ Action Commitment, Internal Facilitator และโครงการเชิงกลยุทธ์ขององค์กร',
    },
  ],
  hrdChecklist: [
    'ต้องการออกแบบหลักสูตร In-house ที่แก้ปัญหาจริง ไม่ใช่หลักสูตรสำเร็จรูป',
    'ต้องการพัฒนาหัวหน้างานและผู้จัดการให้สื่อสาร โค้ช และบริหารความขัดแย้งเป็น',
    'ต้องการสร้างทีมวิทยากรภายใน (Internal Trainer & Facilitator) ที่มีมาตรฐาน',
    'ต้องการยกระดับบรรยากาศการทำงานและ Psychological Safety ในองค์กร',
    'ต้องการระบบติดตามผลหลังการอบรม (AAR & 7-Day / 60-Day Action Commitment)',
    'ต้องการที่ปรึกษาที่เข้าใจทั้งจิตวิทยาคน การสื่อสาร และบริบทธุรกิจ',
    'ต้องการผสมผสาน Human Skills เข้ากับ AI & Future Skills อย่างสมดุล',
    'ต้องการเริ่มต้นจากการปรึกษาโจทย์องค์กรก่อนตัดสินใจเลือกโปรแกรม',
  ],
  consultationQuote:
    '“ไม่มีหลักสูตรสำเร็จรูปที่ดีที่สุดสำหรับทุกองค์กร แต่มีการเรียนรู้ที่ออกแบบให้เหมาะกับคนและบริบทของแต่ละองค์กรได้”',
} as const;
