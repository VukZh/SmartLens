import { Injectable } from "@nestjs/common";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";


dotenv.config();

@Injectable()
export class GeminiService {
  private client: GoogleGenAI
  constructor() {
    this.client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || ""});
  }

  async generateEmbedding(text: string) {
    try {
      const response = await this.client.models.embedContent({
        model: "gemini-embedding-2",
        contents: [
          {
            parts: [{ text }]
          }
        ],
        config: {
          outputDimensionality: 1536
        }
      })
      const firstEmbedding = response.embeddings?.[0];
      return firstEmbedding?.values || [];
    } catch (err: any) {
      console.error('❌ Gemini Backend Embedding Error:', err.message);
      return []
    }
  }
}
