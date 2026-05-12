import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeFood(input: string | { data: string, mimeType: string }) {
  const model = "gemini-3-flash-preview";
  
  let contents: any;
  if (typeof input === 'string') {
    contents = input;
  } else {
    contents = {
      parts: [
        { text: "Analyze the food in this image and provide nutritional information." },
        { inlineData: input }
      ]
    };
  }

  const systemInstruction = `You are NutriCalc AI, a certified dietitian. 
Your task is to identify food and estimate its nutritional content (calories, protein, fat, carbohydrates) based on standard portions (e.g., per 100g or per serving).
Provide a brief professional advice based on the food's nutritional profile.
Always return the response in a structured JSON format.`;

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          foodName: { type: Type.STRING },
          calories: { type: Type.NUMBER, description: "Total calories in kcal" },
          protein: { type: Type.NUMBER, description: "Total protein in grams" },
          fat: { type: Type.NUMBER, description: "Total fat in grams" },
          carbs: { type: Type.NUMBER, description: "Total carbohydrates in grams" },
          portion: { type: Type.STRING, description: "The portion size used for estimation" },
          advice: { type: Type.STRING, description: "Brief dietary advice" }
        },
        required: ["foodName", "calories", "protein", "fat", "carbs", "portion", "advice"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
