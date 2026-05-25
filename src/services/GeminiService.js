import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

class GeminiService {

  constructor() {

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY missing in .env");
    }

    // FIX: store instance properly
    this.ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  async suggestReply(message) {

    try {

      const response = await this.ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: `Suggest a short friendly reply for: "${message}"`,
      });

      const text = response.text;

      console.log(text);

      return text;

    } catch (error) {

      console.log(
        "Gemini Error:",
        error?.message || error
      );

      return "Sounds good 👍";
    }
  }
}

export default new GeminiService();