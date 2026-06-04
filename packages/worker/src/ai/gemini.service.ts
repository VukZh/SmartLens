import { Injectable } from "@nestjs/common";
import { GoogleGenAI } from '@google/genai'
import * as dotenv from 'dotenv'

dotenv.config()

@Injectable()
export class GeminiService {
  private clientAI: GoogleGenAI
  constructor() {
    const key = process.env.GEMINI_API_KEY
    if (!key) {
      console.error('❌ GEMINI_API_KEY is missing in .env')
    }
    this.clientAI = new GoogleGenAI({apiKey: key || ''})
  }

  async generateEmbedding(text: string): Promise<number[]> {
    try {
      const result = await this.clientAI.models.embedContent({
        model: 'gemini-embedding-2',
        contents: [
          {
            parts: [{text}]
          }
        ],
        config: {
          outputDimensionality: 1536
        }
      })
      const firstEmbedding = result.embeddings?.[0]
      return firstEmbedding?.values || []
    } catch (err: any) {
      console.error('❌ Gemini Embedding Error:', err.message)
      return []
    }

  }
}
