import { GoogleGenAI, Type } from "@google/genai";
import { FormData, ApiResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBabyNames = async (formData: FormData): Promise<ApiResponse> => {
  const prompt = `
    ทำหน้าที่เป็นผู้เชี่ยวชาญด้านการตั้งชื่อเด็กไทยสมัยใหม่และโหราศาสตร์ไทย
    
    ข้อมูล:
    - ชื่อเล่นพ่อ: ${formData.fatherName}
    - ชื่อเล่นแม่: ${formData.motherName}
    - วันเกิดลูก: ${formData.birthDate}
    - เพศ: ${formData.gender}
    - หมายเหตุเพิ่มเติม: ${formData.additionalNotes || '-'}

    งานของคุณ:
    1. วิเคราะห์วันเกิดเพื่อหา "วัน" ทางโหราศาสตร์ (เช่น วันจันทร์ วันอังคาร) และความเป็นสิริมงคลของวันนี้ (กาลกิณีที่ควรเลี่ยง, อักษรศรีที่ควรใช้)
    2. สร้างชื่อเล่น (Nickname) จำนวน 6-8 ชื่อ ที่มีความคิดสร้างสรรค์ โดยใช้หลักการ:
       - ผสมคำจากชื่อพ่อและแม่
       - หรือ มีความคล้องจอง
       - หรือ เป็นคำที่มีความหมายดี ทันสมัย อินเทรนด์ (Cool & Modern)
       - ต้องถูกต้องตามหลักทักษา (เลี่ยงอักษรกาลกิณีของวันเกิดนั้นๆ)
    3. ให้คำอธิบายความหมายและที่มาของแต่ละชื่อ รวมถึงบอกว่าทำไมถึงเป็นมงคล

    รูปแบบ Output ต้องเป็น JSON ตาม Schema ที่กำหนดเท่านั้น
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "บทวิเคราะห์สั้นๆ เกี่ยวกับดวงวันเกิดและหลักการตั้งชื่อสำหรับเด็กคนนี้",
            },
            names: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  nickname: { type: Type.STRING, description: "ชื่อเล่นที่แนะนำ" },
                  meaning: { type: Type.STRING, description: "ความหมายของชื่อ" },
                  origin: { type: Type.STRING, description: "ที่มาของชื่อ (เช่น ผสมจากคำไหน)" },
                  luckFactor: { type: Type.STRING, description: "ความเป็นสิริมงคล (เช่น มีเดช มีศรี)" },
                },
                required: ["nickname", "meaning", "origin", "luckFactor"]
              },
            },
          },
          required: ["summary", "names"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No data returned from Gemini");
    }

    return JSON.parse(jsonText) as ApiResponse;

  } catch (error) {
    console.error("Error generating names:", error);
    throw error;
  }
};