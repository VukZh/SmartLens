import { Injectable } from "@nestjs/common";
import { DBService } from "../db/db.service";
import { RssService } from "./rss.service";

@Injectable()
export class NewsService {
  constructor(private db: DBService, private rss: RssService) {}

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
          await this.db.news.create({
            data: {
              title: item.title || 'No title',
              content: item.content || '',
              url: item.url,
              source: item.source,
              publishedAt: item.publishedAt
            }
          })
          console.log('✅ Saved: ${item.title}')
        }
      }
    }
    console.log('✨ Sync finished')
  }
}
