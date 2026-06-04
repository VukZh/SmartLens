import { Injectable } from "@nestjs/common";
import { DBService } from "../db/db.service";
import { RssService } from "./rss.service";
import { GeminiService } from "../ai/gemini.service";

@Injectable()
export class NewsService {
  constructor(private db: DBService, private rss: RssService, private gemini: GeminiService) {
  }

  async syncNews() {
    console.log('🔄 Starting news synchronization...')
    const sources = await this.db.newsSource.findMany({
      where: {
        isActive: true
      }
    })

    for (const source of sources) {
      console.log(`📡 Fetching from: ${source.name}`)
      const items = await this.rss.fetchFeed(source.url)

      console.log(`📦 Processing ${items.length} news items...`);

      if (!items || items.length === 0) continue;

      for (const item of items) {
        const exists = await this.db.news.findUnique({
          where: {
            url: item.url || ''
          }
        })
        if (!exists && item.url) {
          try {
            const textToEmbed = `${item.title}.${item.content}`

            const vector = await this.gemini.generateEmbedding(textToEmbed)

            if (vector && vector.length > 0) {
              await this.db.$executeRawUnsafe(
                `INSERT INTO "News" ("id", "title", "content", "url", "source", "publishedAt", "embeddings")
               VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6::vector)`,
                item.title || 'No title',
                item.content || '',
                item.url,
                item.source,
                item.publishedAt,
                `[${vector.join(',')}]` // Превращаем [0.1, 0.2] в "[0.1, 0.2]"
              )
            }
            console.log(`✅ Saved: ${item.title}`)
          } catch (err: any) {
            console.log(`❌ Failed to save news ${item.title}:`, err.message)
          }


        }
      }
    }
    console.log('✨ Sync finished')
  }
}
