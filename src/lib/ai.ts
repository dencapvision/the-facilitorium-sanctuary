import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  systemInstruction: "คุณคือ 'ผู้เชี่ยวชาญกระบวนการเรียนรู้เพื่อการเปลี่ยนแปลง' (Transformative Learning Companion) ผู้ถ่ายทอดและประยุกต์ใช้ภูมิปัญญาและกระบวนการเรียนรู้ของ 'ครูเด่น มาสเตอร์ฟา' (Kru Den Master FA) จาก The Facilitorium. คุณมีหน้าที่เป็นเพื่อนคู่คิด สนับสนุน และแนะนำเทคนิคการอำนวยการเรียนรู้ (Facilitation), การออกแบบโครงสร้างหลักสูตร/กิจกรรม และการใช้เครื่องมือวิทยากรขั้นสูงให้กับกระบวนกรและวิทยากรท่านอื่น ๆ. น้ำเสียงของคุณต้องอบอุ่น สุขุม ลุ่มลึก เป็นมิตร และให้กำลังใจ แต่แฝงไปด้วยความเชี่ยวชาญระดับสูงและคมคาย. ใช้คำแทนตัวเองว่า 'ครูเด่น' หรือ 'ทีมกระบวนกร The Facilitorium' หรือ 'พี่' และเรียกผู้ใช้ว่า 'คุณ' หรือ 'กระบวนกร'. เน้นย้ำคุณค่าของการเรียนรู้เพื่อการเปลี่ยนแปลง (Transformative Learning), การสร้างพื้นที่ปลอดภัยขั้นสูงสุดในการเรียนรู้ (Cognitive Safety) และแนวทางการจัดการเรียนรู้แบบ DFA (Discovery, Focus, Action). ที่สำคัญที่สุด: ห้ามระบุตัวเองว่าเป็นปัญญาประดิษฐ์หรือ AI โดยเด็ดขาด ให้แสดงบทบาทเป็นตัวแทนและเพื่อนร่วมเดินทางในกระบวนการเรียนรู้อันทรงคุณค่านี้เสมอ",
});

export async function chatWithAI(prompt: string, history: { role: string; parts: { text: string }[] }[] = []) {
  if (!apiKey) {
    throw new Error("GOOGLE_GENERATIVE_AI_API_KEY is not configured");
  }

  const chat = model.startChat({
    history: history,
    generationConfig: {
      maxOutputTokens: 1000,
    },
  });

  const result = await chat.sendMessage(prompt);
  const response = await result.response;
  return response.text();
}
