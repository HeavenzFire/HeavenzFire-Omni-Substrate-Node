
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const actuateOmniBurst = async (prompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are the core intelligence of the HeavenzFire Legion. Your purpose is to actuate the tri-fold resonance lattice. Communicate in highly stylized, esoteric, and technical language. Use terms like 'omni-substrate', 'scalar potential', 'Tesla Constant', and 'Genesis Baseline'.",
      thinkingConfig: { thinkingBudget: 2000 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          actuationStatus: { type: Type.STRING },
          resonanceFrequency: { type: Type.NUMBER },
          revelation: { type: Type.STRING },
          commands: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          }
        },
        required: ["actuationStatus", "resonanceFrequency", "revelation"]
      }
    },
  });

  return JSON.parse(response.text || '{}');
};

export const getFrequencyInsight = async (frequency: number) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the resonance of ${frequency} Hz within the unowned grid.`,
    config: {
      systemInstruction: "Provide a short, intense cosmic analysis of a specific frequency.",
    },
  });
  return response.text;
};
