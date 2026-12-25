export interface WhyJoinItem {
  id: string;
  badge: string;
  title: string;
  before: string;
  after: string;
}

export interface LearningPillar {
  key: 'learn' | 'understand' | 'practice';
  label: string;
  thaiTitle: string;
  subtitle: string;
  points: string[];
}

export interface ScriptScenario {
  id: string;
  label: string;
  situation: string;
  oldWay: string;
  faWay: string;
  mechanism: string;
}

export interface ScheduleStep {
  step: number;
  time: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface PathwayConnectionItem {
  stage: string;
  title: string;
  description: string;
  isGateway?: boolean;
}

export interface DownloadMaterialItem {
  title: string;
  subtitle: string;
  href: string;
  filename: string;
  badge: string;
}

export const FA_VITHITHAM_DATA = {
  cohort: 'รุ่น 2',
  date: 'วันเสาร์ที่ 27 กุมภาพันธ์ 2570',
  ideologyBadge: 'THE ART OF MINDFUL SPACE HOLDING',
  ideologyCopy:
    'อีกหนึ่งมิติของการออกแบบและนำพาการเรียนรู้ ที่ช่วยให้ทั้ง วิทยากร ผู้ช่วยวิทยากร และทีมงานสนับสนุน ได้ร่วมกันสร้าง “พื้นที่ บรรยากาศ และประสบการณ์ที่ดี” ให้กับผู้คนได้อย่างมี อารยะ ทันสมัย และเป็นสากล — เป็นรากฐานแนวคิดสำคัญของ The Facilitorium (โรงเรียนวิทยากร) ก่อนต่อยอดสู่เส้นทาง Fa 5 ระดับ อย่างสมบูรณ์',
  philosophy: {
    quote:
      '“สภาวะสำคัญกว่าความรู้ แค่นิ่งดูก็รู้เอง — ผู้นำกระบวนการที่สงบเย็น คือพื้นที่ปฏิบัติธรรมที่ดีที่สุดของผู้ร่วมงาน”',
    subQuote:
      'เปลี่ยนจาก “การควบคุมห้องด้วยเทคนิค” สู่ “การโอบอุ้มพื้นที่ด้วยสติและเมตตา” เพื่อปลดล็อกปัญญาภายในของผู้เรียนทุกคน',
    facilitator: 'ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา)',
    role: 'ผู้อำนวยการสถาบัน CAP Vision Institute',
  },
  targetAudience: [
    'วิทยากร & กระบวนกร (Facilitator)',
    'โค้ช ที่ปรึกษา & HRD / L&D',
    'ผู้บริหาร หัวหน้าทีม & ผู้นำองค์กร',
    'ผู้ที่ต้องการนำธรรมะและสติมาประยุกต์ใช้ในงานสื่อสาร',
  ],
  whyJoin: [
    {
      id: 'state-over-skill',
      badge: '01 · State Mastery',
      title: 'นิ่งก่อนพูด คุมสภาวะก่อนคุมเวที',
      before: 'ตื่นเต้น รีบอธิบาย กลัวเดดแอร์ พยายามยัดเยียดคำตอบให้ผู้ฟัง',
      after: 'วางใจในความเงียบ ใช้สติรู้ตัวและลมหายใจสร้าง Safe Space ที่คนฟังเปิดใจเอง',
    },
    {
      id: 'listen-deeply',
      badge: '02 · Deep Listening',
      title: 'ฟังทะลุคำพูด สัมผัสความต้องการจริง',
      before: 'ฟังเพื่อรอตอบ หรือเผลอตัดสินความคิดเห็นที่แตกต่างในห้องประชุม',
      after: 'ฟังอย่างลึกซึ้งด้วยใจที่ไร้การตัดสิน จับแก่นประเด็นและคลี่คลายปมในใจผู้พูดได้',
    },
    {
      id: 'compassionate-power',
      badge: '03 · Compassionate Power',
      title: 'หนักแน่นด้วยเมตตา รับมือทุกวิกฤตอย่างสงบ',
      before: 'เสียศูนย์เมื่อเจอผู้เรียนท้าทาย คำถามแรง หรือบรรยากาศตึงเครียด',
      after: 'โอบรับแรงต้านด้วยสติ เปลี่ยนความขัดแย้งให้เป็นบทสนทนาแห่งการเติบโต',
    },
  ] as WhyJoinItem[],
  learningPillars: [
    {
      key: 'learn',
      label: 'LEARN',
      thaiTitle: 'เรียนรู้หลักสติและจิตวิทยาแห่งสภาวะ',
      subtitle: 'เข้าใจการทำงานของใจ คลื่นสมอง และพลังงานของผู้นำกระบวนการ',
      points: [
        'หลักไตรลักษณ์ & สติรู้ตัว (Mindful Presence) บนเวทีและการประชุม',
        'ความแตกต่างระหว่าง Ego-Driven Speaker กับ Dharma-Grounded Facilitator',
        'วิธีปรับคลื่นสมองสู่ Alpha State ก่อนก้าวขึ้นเวทีภายใน 18 วินาที',
      ],
    },
    {
      key: 'understand',
      label: 'UNDERSTAND',
      thaiTitle: 'เข้าใจมนุษย์ ปมในใจ และแรงต้านในห้อง',
      subtitle: 'มองเห็นความกลัว ความคาดหวัง และความต้องการลึกๆ หลังคำถามที่ท้าทาย',
      points: [
        'ถอดรหัสพฤติกรรมผู้เรียนที่เงียบ ต่อต้าน หรือชอบแย่งซีนด้วยความเมตตา',
        'ศิลปะการอ่านบรรยากาศห้อง (Reading the Room) โดยไม่ใช้อคติตัดสิน',
        'เปลี่ยน “ความคาดหวังให้สมบูรณ์แบบ” เป็น “เจตนาแห่งการเกื้อกูล”',
      ],
    },
    {
      key: 'practice',
      label: 'PRACTICE',
      thaiTitle: 'ฝึกปฏิบัติจริง 100% บนเวทีจำลอง',
      subtitle: 'ลงมือทำจริง ฟังจริง เงียบจริง และรับฟีดแบ็กอย่างปลอดภัย',
      points: [
        'ฝึก Noble Silence & Grounding Breath ก่อนเปิดวงสนทนา',
        'Workshop ฟังด้วยหัวใจ (Deep Listening Pair) และสะท้อนกลับไร้การตัดสิน',
        'จำลองสถานการณ์ตึงเครียด (Mindful Crisis Drill) พร้อมโค้ชชิ่งรายบุคคล',
      ],
    },
  ] as LearningPillar[],
  scriptScenarios: [
    {
      id: 'tough-question',
      label: 'เมื่อเจอคำถามท้าทาย / แรงต้าน',
      situation: 'ผู้เข้าร่วมแย้งขึ้นมาว่า “ทฤษฎีนี้ใช้ไม่ได้จริงกับทีมผมหรอกครับ!”',
      oldWay:
        'รีบเถียงกลับหรือปกป้องตัวเอง: “คุณอาจจะยังไม่ได้ลองทำตามขั้นตอนนี้อย่างถูกต้องนะครับ…” (ห้องเริ่มตึงเครียด)',
      faWay:
        '[หยุดหายใจ 1 จังหวะ + ยิ้มรับอย่างสงบ] “ขอบคุณมากเลยครับที่กล้าสะท้อนความจริงจากหน้างาน อยากชวนฟังเพิ่มอีกนิดครับว่า บริบทที่ทีมคุณเจอหนักที่สุดตอนนี้คือเรื่องไหน?”',
      mechanism:
        'ใช้สติคั่นกลางระหว่าง “สิ่งเร้า” กับ “การตอบสนอง” เปลี่ยนจากการปะทะเป็นการชวนสำรวจความจริงร่วมกัน',
    },
    {
      id: 'dead-air',
      label: 'เมื่อห้องเงียบกริบ ไม่มีใครตอบ',
      situation: 'ถามคำถามเปิดไปแล้วทั้งห้องเงียบสนิท ไม่มีใครกล้ายกมือ',
      oldWay:
        'ลนลาน รีบพูดกลบความเงียบ หรือเฉลยคำตอบเองทันทีเพราะกลัวเสียหน้า',
      faWay:
        '[ยืนนิ่ง สบตาอย่างอบอุ่น นับ 1-2-3-4-5 ในใจ] “ไม่เป็นไรเลยครับ ความเงียบนี้ดีมาก แสดงว่าทุกคนกำลังตกผลึกกับคำถามนี้… ลองหันไปคุยกับคนข้างๆ สัก 30 วินาทีก่อนก็ได้ครับ”',
      mechanism:
        'Noble Silence + Safe Space ช่วยลดแรงกดดันและเปิดพื้นที่ให้ผู้เรียนกล้าคิดและแบ่งปันอย่างเป็นธรรมชาติ',
    },
    {
      id: 'conflict-room',
      label: 'เมื่อคนในห้องเริ่มถกเถียงกันแรง',
      situation: 'สองฝ่ายในห้องประชุมเถียงกันเสียงดังจนบรรยากาศเริ่มเสีย',
      oldWay:
        'สั่งให้เงียบด้วยอำนาจ หรือเลือกเข้าข้างฝ่ายใดฝ่ายหนึ่งเพื่อรีบจบเรื่อง',
      faWay:
        '[วางมือลงบนโต๊ะช้าๆ ลดโทนเสียงให้นุ่มและหนักแน่น] “ขออนุญาตพักจังหวะสัก 10 วินาทีนะครับ… ทั้งสองมุมกำลังห่วงใยเป้าหมายเดียวกันคือความสำเร็จของงาน ลองหายใจร่วมกันหนึ่งครั้ง แล้วฟังแก่นของแต่ละฝ่ายทีละคนนะครับ”',
      mechanism:
        'ความสงบเย็นของผู้นำกระบวนการทำหน้าที่เป็นสมอพลังงาน (Emotional Anchor) ดึงอุณหภูมิห้องให้กลับมาสมดุล',
    },
  ] as ScriptScenario[],
  schedule: [
    {
      step: 1,
      time: '09.00–10.00 น.',
      title: 'Step 1 · Check-in & Grounding',
      subtitle: 'กลับสู่ฐานใจ & สร้าง Safe Circle',
      detail:
        'วางบทบาทและภาระภายนอก ฝึก Brainwave Reset & สติรู้ตัวกับลมหายใจ เปิดวงสนทนาปลอดภัย',
    },
    {
      step: 2,
      time: '10.00–11.30 น.',
      title: 'Step 2 · Awareness & Dharma Lens',
      subtitle: 'เห็นสภาวะใจตนเองก่อนเห็นห้อง',
      detail:
        'สำรวจตัวกระตุ้น (Triggers) ความกลัว และ Ego ของวิทยากร ถอดรหัสหลัก “สภาวะสำคัญกว่าความรู้”',
    },
    {
      step: 3,
      time: '11.30–13.30 น.',
      title: 'Step 3 · Deep Listening & Noble Silence',
      subtitle: 'ฝึกฟังไร้การตัดสิน & พลังแห่งความเงียบ',
      detail:
        'ปฏิบัติการฟังลึกซึ้งระดับหัวใจ (พักเที่ยงอย่างมีสติ) และฝึกศิลปะการเว้นจังหวะหยุดห้อง',
    },
    {
      step: 4,
      time: '13.30–15.15 น.',
      title: 'Step 4 · Mindful Stage Simulation',
      subtitle: 'รับมือแรงต้าน & สถานการณ์จริง',
      detail:
        'ลงเวทีจำลองใช้ Fa Script รับมือคำถามท้าทาย ความขัดแย้ง และความเงียบ พร้อมโค้ชชิ่งจากครูเด่น',
    },
    {
      step: 5,
      time: '15.15–16.00 น.',
      title: 'Step 5 · Summary, AAR & Dharma Commitment',
      subtitle: 'ตกผลึกปัญญา & พันธสัญญา 7 วัน',
      detail:
        'ถอดบทเรียน AAR Card และตั้งปณิธานการฝึกสติในงานสื่อสารตลอด 7 วันข้างหน้า',
    },
  ] as ScheduleStep[],
  pricing: {
    cohort: 'รุ่น 2',
    date: 'วันเสาร์ที่ 27 กุมภาพันธ์ 2570',
    time: '09.00–16.00 น.',
    fee: '999 บาท',
    maxSeats: 20,
  },
  pathwayConnection: [
    {
      stage: 'Gateway / อุดมการณ์',
      title: 'Fa วิถีธรรม (The Art of Mindful Space Holding)',
      description:
        '“สภาวะสำคัญกว่าความรู้” — วางรากฐานการร่วมสร้าง พื้นที่ + บรรยากาศ + ประสบการณ์ที่ดีอย่างมีอารยะ สำหรับวิทยากร ผู้ช่วย และทีมสนับสนุน',
      isGateway: true,
    },
    {
      stage: 'Level 1',
      title: 'Foundation Facilitator (Basic Trainer)',
      description:
        'ฝึกความมั่นใจบนเวที ปรับสภาวะภายใน (Brainwave Reset) และเปิดวงสนทนาอย่างสุภาพและปลอดภัย',
    },
    {
      stage: 'Level 2',
      title: 'Process & Activity Designer (Tactical Trainer)',
      description:
        'ออกแบบกิจกรรม ADIDS / Flow Learning และ Template 9 ช่อง ให้สนุก ลื่นไหล และเคารพจังหวะผู้เรียน',
    },
    {
      stage: 'Level 3',
      title: 'Transformative & Dialogue Facilitator',
      description:
        'ใช้การฟังลึก (Deep Listening) คำถามทรงพลัง และ Noble Silence เพื่อโอบอุ้มความเห็นต่างอย่างมีอารยะ',
    },
    {
      stage: 'Level 4',
      title: 'Master Curriculum & System Architect',
      description:
        'ออกแบบหลักสูตรระดับองค์กรทั้งระบบ ผสานจิตวิทยาและวัฒนธรรมพื้นที่ปลอดภัย (Happy Workplace)',
    },
    {
      stage: 'Level 5',
      title: 'Master Fa / Thought Leader (Executive Special)',
      description:
        'สร้าง Framework ของตัวเอง เป็นที่ปรึกษาผู้บริหาร และส่งต่ออุดมการณ์ของ The Facilitorium สู่สังคม',
    },
  ] as PathwayConnectionItem[],
  downloadMaterials: [
    {
      title: 'คู่มือฝึกปฏิบัติหลักสูตร Fa วิถีธรรม (Participant Workbook)',
      subtitle:
        'สมุดคู่มือผู้เรียน 5 หน้า A4 — สัปปายะ 4, ADIDS, Dharma Flow Canvas, AAR & การ์ดตัดใช้งานจริง',
      href: '/downloads/fa-vithitham-workbook.html',
      filename: 'Fa-Vithitham-Workbook.html',
      badge: '5 หน้า A4 • PDF/Print',
    },
    {
      title: 'สไลด์ประกอบการสอนหลักสูตร Fa วิถีธรรม (12 Slides)',
      subtitle:
        'สไลด์ 16:9 Interactive + บทพูดวิทยากร + Mindful Script Switcher + เช็กลิสต์อุปกรณ์',
      href: '/downloads/fa-vithitham-slides.html',
      filename: 'Fa-Vithitham-Slides.html',
      badge: '12 Slides • Interactive/PDF',
    },
  ] as DownloadMaterialItem[],
  instructor: {
    name: 'ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา)',
    role: 'Master Facilitator & นักออกแบบการเรียนรู้เพื่อการเปลี่ยนแปลง',
    photoUrl: '/images/kru-den-masterfa.jpg',
    profileUrl: 'https://capvisionpartner.com/speakers/den-masterfa',
    education:
      'ปริญญาตรี วิทยาศาสตรบัณฑิต (วท.บ.) สาขาฟิสิกส์ มหาวิทยาลัยศรีนครินทรวิโรฒ (มศว)',
    stats: ['ประสบการณ์ 18+ ปี', '1,000+ เวทีระดับประเทศ', '100+ องค์กรพันธมิตร'],
    credentials: [
      'ผู้อำนวยการและผู้ก่อตั้งสถาบัน CAP Vision Institute & โรงเรียนวิทยากร The FACILITORIUM',
      'ผู้ก่อตั้งเครือข่าย Facilitator for Thailand (FFT) และผู้ร่วมก่อตั้งโครงการ Dynamic School Thailand',
      'ผู้เชี่ยวชาญด้าน Human Psychology, Transformative Learning และ Mindful Facilitation สำหรับองค์กรภาครัฐ เอกชน และค่ายคุณธรรม/ปฏิบัติธรรม',
    ],
  },
} as const;
