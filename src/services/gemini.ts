import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function transcribeAudio(audioBase64: string, mimeType: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            inlineData: {
              data: audioBase64,
              mimeType: mimeType,
            },
          },
          {
            text: "Please transcribe this audio recording. Identify different speakers if possible (e.g., Speaker 1, Speaker 2). Include timestamps if they are clear. Provide a clean, accurate transcript.",
          },
        ],
      },
    ],
  });

  return response.text;
}

export async function generateMinutes(transcript: string, customPrompt: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            text: `Based on the following meeting transcript, generate meeting minutes. 
            
            TRANSCRIPT:
            ${transcript}
            
            USER FORMAT/INSTRUCTIONS:
            ${customPrompt || "Provide a standard meeting minutes format including: Attendees, Agenda, Key Discussion Points, Decisions Made, and Action Items."}`,
          },
        ],
      },
    ],
  });

  return response.text;
}
