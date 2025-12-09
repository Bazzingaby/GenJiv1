import { GoogleGenAI } from "@google/genai";
import { Species } from '../types';

export const generateSpeciesImage = async (species: Species): Promise<string> => {
  // 1. Check/Request API Key
  // Accessing aistudio via 'any' to avoid type declaration conflicts with global definition
  if ((window as any).aistudio) {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
    }
  }

  // 2. Initialize Client
  // Using process.env.API_KEY as per instructions, assuming it's injected after selection
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // 3. Construct Prompt
  const prompt = `
    A hyper-realistic, high-fidelity nature photography shot of a ${species.commonName} (${species.scientificName}).
    Context: The animal is in its natural habitat: ${species.biomes.join(', ')}.
    Lighting: Cinematic, golden hour or dramatic natural lighting.
    Detail: 8k resolution, highly detailed texture, National Geographic style.
    ${species.spiritForm ? 'Visual Style: Ethereal, translucent spirit form, glowing slightly, ghost-like appearance.' : ''}
  `;

  try {
    // 4. Call API
    // Using gemini-2.5-flash-image (Nano Banana) for better rate limits/free tier usage
    // Note: imageSize is not supported on Flash models, only on Pro.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt }
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      },
    });

    // 5. Extract Image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};