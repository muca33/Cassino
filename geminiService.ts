import { GoogleGenAI } from "@google/genai";
import { Promotion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Helper to check if API key is present
const hasKey = !!process.env.API_KEY;

export const generatePromoContent = async (): Promise<Promotion[]> => {
  if (!hasKey) {
    // Fallback if no API key
    return [
      {
        id: '1',
        title: 'Welcome Frost Bonus',
        description: 'Get 100% match on your first simulated deposit!',
        code: 'ICE100',
        bonusAmount: 'R$ 500',
        bgImage: 'https://picsum.photos/seed/ice1/400/200'
      }
    ];
  }

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `Generate 3 creative, exciting online casino promotions for a site called "IceVerse". 
    Focus on themes of ice, speed, and luck. 
    Return strictly a JSON array of objects with keys: id (string), title (string), description (string), code (string), bonusAmount (string).
    Do not include markdown formatting like \`\`\`json.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || '[]';
    const data = JSON.parse(text);
    
    // Enrich with placeholder images
    return data.map((item: any, index: number) => ({
      ...item,
      bgImage: `https://picsum.photos/seed/promo${index}/400/200`
    }));

  } catch (error) {
    console.error("Gemini Promo Error:", error);
    return [];
  }
};

export const getAILuckAnalysis = async (winAmount: number, bet: number): Promise<string> => {
  if (!hasKey) return winAmount > 0 ? "Lucky streak detected!" : "Ice cold... try again!";

  try {
    const model = 'gemini-3-flash-preview';
    const isWin = winAmount > 0;
    const ratio = winAmount / bet;
    
    let context = isWin 
      ? `The user just won ${winAmount} credits (Bet: ${bet}). Ratio: ${ratio.toFixed(1)}x. Verify big wins.`
      : `The user lost ${bet} credits.`;

    const prompt = `You are the AI Pit Boss of "IceVerse Casino". 
    ${context}
    Give a short, witty, 1-sentence comment about their luck. Use gambling slang and ice puns.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Spin again!";
  } catch (error) {
    return "The spirits of fortune are silent.";
  }
};