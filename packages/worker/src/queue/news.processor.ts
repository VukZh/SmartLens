import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { DBService } from "../db/db.service";
import { GeminiService } from "../ai/gemini.service";
import { Job } from "bullmq";

@Processor('news-sync')
export class NewsProcessor extends WorkerHost{

  private readonly logger = new Logger(NewsProcessor.name);

  constructor(private readonly db: DBService, private readonly gemini: GeminiService) {
    super();
    this.logger.log('NewsProcessor initialized');
  }

  async process(job: Job<any, any, string>): Promise<any> {
    const {id, title, content} = job.data;
    this.logger.log(`Processing news embedding: ${title.substring(0, 30)}...`);
    try {
      const textToEmbed = `${title}.${content}`
      const vector = await this.gemini.generateEmbedding(textToEmbed);

      if (!vector || vector.length === 0) {
        throw new Error(`Failed to generate embedding for news: ${title.substring(0, 30)}...`);
      }

      await this.db.$executeRaw`
        UPDATE "News" SET embeddings = ${`[${vector.join(',')}]`}::vector WHERE id = ${id}
      `
      this.logger.log(`✨ Successfully processed news embedding: ${title.substring(0, 30)}...`);

      return {
        success: 'ok',
      }
    }
    catch (error: any) {
      this.logger.error(`Failed to process news embedding: ${title.substring(0, 30)}...`, error.message);
      throw error;
    }
  }
}
