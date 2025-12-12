import { GoogleGenAI, Type } from "@google/genai";
import { HeroClass } from "../types";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = 'gemini-2.5-flash';

interface HabitDetails {
  category: string;
  bookTitle?: string;
  bookProgress?: string;
  meditationStyle?: string;
  location?: string;
  creativeMedium?: string;
  duration?: string;
}

export const gamifyHabit = async (
  habitText: string, 
  heroClass: HeroClass, 
  difficulty: string, 
  type: 'daily' | 'one-time' = 'daily',
  details?: HabitDetails
) => {
  const taskType = type === 'daily' ? 'daily habit' : 'one-time quest';
  
  let contextString = "";
  if (details) {
    if (details.bookTitle) contextString += ` The user is reading '${details.bookTitle}'`;
    if (details.bookProgress) contextString += ` at this stage: '${details.bookProgress}'`;
    if (details.meditationStyle) contextString += ` using the '${details.meditationStyle}' technique`;
    if (details.location) contextString += ` at location: '${details.location}'`;
    if (details.duration) contextString += ` for duration: '${details.duration}'`;
    if (details.creativeMedium) contextString += ` using medium/instrument: '${details.creativeMedium}'`;
  }

  const prompt = `
    You are a creative game master for an RPG habit tracker.
    Transform the ${details?.category || 'general'} task "${habitText}" into an exciting fantasy quest title and description suitable for a ${heroClass}.
    
    Context: ${contextString}
    Difficulty: ${difficulty}.
    
    The tone should be encouraging, epic, and fun.
    If it is a reading task involving a specific book, theme the quest around the book's genre or content if possible.
    If it is a meditation task, use mystical or spiritual themes.
    If it is creative, use bardic or artisan themes.
    
    Return the result in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A fantasy quest name for the habit" },
            description: { type: Type.STRING, description: "A short, lore-rich description of the task (max 2 sentences)" },
            flavorText: { type: Type.STRING, description: "A very short encouraging quote upon completion" }
          },
          required: ["title", "description", "flavorText"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as { title: string; description: string; flavorText: string };
  } catch (error) {
    console.error("AI Generation Error:", error);
    // Fallback if AI fails
    return {
      title: `Quest: ${habitText}`,
      description: `Complete the task of ${habitText} to earn rewards.`,
      flavorText: "Victory awaits!"
    };
  }
};

export const generateMotivation = async (heroName: string, recentFeat: string) => {
    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: `Write a very short, punchy (1 sentence) congratulatory message for ${heroName} who just completed: ${recentFeat}. Use RPG terminology.`
        });
        return response.text;
    } catch (e) {
        return "Well done, Hero!";
    }
}