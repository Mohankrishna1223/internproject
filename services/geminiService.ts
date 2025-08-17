
import { GoogleGenAI } from "@google/genai";
import { PredictionInput, PredictionResult } from "../types";

// Use import.meta.env for Vite environment variables
const API_KEY = import.meta.env.VITE_API_KEY || '';

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

// Create the API client with error handling
let ai;
try {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} catch (error) {
  console.error("Failed to initialize GoogleGenAI:", error);
  ai = null;
}

export const generateRecommendations = async (input: PredictionInput, prediction: PredictionResult): Promise<string> => {
  if (!API_KEY || !ai) {
    return Promise.resolve(`--- AI Recommendations Offline ---\n\nBased on the forecast:\n- Delay: ~${prediction.delay} min\n- Risk: ${prediction.risk}\n\nPlease plan your commute accordingly. Adjust travel time and drive with extra caution, especially in adverse weather.`);
  }

  const { city, time, weather } = input;
  const { delay, risk } = prediction;

  const prompt = `
You are an expert commuter assistant. Your task is to provide actionable recommendations based on a weather and traffic forecast.

**Forecast Details:**
- **Location:** ${city}
- **Time:** ${time}
- **Weather:** ${weather}
- **Predicted Commute Delay:** Approximately ${delay} minutes longer than usual.
- **Predicted Accident Risk:** ${risk}

Based on this information, provide clear, concise, and helpful recommendations for a person commuting to work. Structure your response into the following sections using markdown-like headings (e.g., **Section Title**):

1.  **Overall Summary:** A brief, encouraging overview of the situation.
2.  **Travel Timing:** Suggest a specific time adjustment (e.g., "Leave 30-45 minutes earlier").
3.  **Safety Tips:** Provide specific advice for driving or traveling safely in these weather conditions.
4.  **Public Transport:** Note potential impacts on public transit and whether it's a good alternative.
5.  **Alternative Options:** If conditions are severe, suggest considering remote work.
`;

  try {
    // Fallback to a simpler model if available
    const modelName = 'gemini-1.0-pro';
    console.log(`Attempting to use model: ${modelName}`);
    
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating recommendations from Gemini:", error);
    
    // Return a fallback message instead of throwing an error
    return `--- AI Recommendations Unavailable ---\n\nBased on the forecast:\n- Delay: ~${prediction.delay} min\n- Risk: ${prediction.risk}\n\nPlease plan your commute accordingly. Adjust travel time and drive with extra caution, especially in adverse weather.\n\n(Note: AI recommendations are temporarily unavailable. Please try again later.)`;
  }
};
