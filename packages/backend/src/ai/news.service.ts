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
    return await this.db.$queryRawUnsafe(
      `
          SELECT title, content, source, "publishedAt"
          FROM "News"
          ORDER BY embeddings <=> $1::vector ASC
          LIMIT $2
    `,
      vectorStr,
      limit,
    );
  }
}
