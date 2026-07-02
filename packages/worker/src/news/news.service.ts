import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { DBService } from "../db/db.service";
import { RssService } from "./rss.service";
import { GeminiService } from "../ai/gemini.service";
import { Cron, CronExpression } from "@nestjs/schedule";
import { InjectQueue } from "@nestjs/bullmq";
import { Queue } from "bullmq";

@Injectable()
export class NewsService implements OnModuleInit {

  private logger = new Logger(NewsService.name);

  constructor(private db: DBService, private rss: RssService, @InjectQueue('news-sync') private newsQueue: Queue) {
  }

  async onModuleInit() {
    try {
      await this.syncNews();
    } catch (e: any) {
      this.logger.error(`Initial news sync failed: ${e.message}`);
    }
  }

  @Cron(CronExpression.EVERY_30_MINUTES)
  async syncNews() {
    this.logger.log('🔄 Starting news synchronization (Queue-based)...')
    const sources = await this.db.newsSource.findMany({
      where: {
        isActive: true
      }
    })

    for (const source of sources) {
      this.logger.log(`📡 Fetching from: ${source.name}`)
      const items = await this.rss.fetchFeed(source.url)

      this.logger.log(`📦 Processing ${items.length} news items...`);

      if (!items || items.length === 0) continue;

      for (const item of items) {
        const exists = await this.db.news.findUnique({
          where: {
            url: item.url || ''
          }
        })
        if (!exists && item.url) {
          try {
            const savedNews = await this.db.news.create({
              data: {
                title: item.title || 'No title',
                content: item.content || '',
                url: item.url,
                source: item.source,
                publishedAt: item.publishedAt
              }
            })
            this.logger.log(`✅ Saved: ${item.title}`)

            await this.newsQueue.add('process-news', {
              id: savedNews.id,
              title: savedNews.title,
              content: savedNews.content
            }, {
              attempts: 3,
              backoff: {
                type: 'exponential',
                delay: 10000
              },
              removeOnComplete: true
            })

            this.logger.log(`📦 Queued for embedding: ${item.title}`);

          } catch (err: any) {
            this.logger.error(`❌ Failed to queue news ${item.title}:`, err.message)
          }


        }
      }
    }
    this.logger.log('✨ Producer finished: All new items are in queue')
  }
}
