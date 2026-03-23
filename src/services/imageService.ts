import { GoogleGenAI } from "@google/genai";

export async function generateSpaHeroImage() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A luxurious and serene interior photo of a premium spa treatment room, featuring stacked smooth, dark basalt massage stones in focus on the right side. The background is a soft, blurred scene of warm candlelight, plush folded towels, and subtle aromatherapy diffusers, conveying a sense of deep tranquility and high-end wellness. The lighting is low and inviting with a clear area on the left for text. High-resolution, professional spa photography.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
