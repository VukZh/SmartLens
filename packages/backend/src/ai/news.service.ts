import { Injectable } from '@nestjs/common';
import { DBService } from '../db/db.service';
import { GeminiService } from '../crypto/gemini.service';

@Injectable()
export class NewsService {
  constructor(
    private db: DBService,
    private gemini: GeminiService,
  ) {}

  async getSemanticContext(query: string, limit: number = 4) {
    const queryVector = await this.gemini.generateEmbedding(query);
    if (queryVector.length === 0) return [];
    const vectorStr = `[${queryVector.join(',')}]`;
    return await this.db.$queryRaw<any[]>
      `
          SELECT title, content, source, "publishedAt"
          FROM "News"
          WHERE (embeddings <=> ${vectorStr}::vector) < 0.5
              AND "publishedAt" > NOW() - INTERVAL '7 days'
          ORDER BY embeddings <=> ${vectorStr}::vector ASC
          LIMIT ${limit}
    `;
  }
}
