import { Module } from '@nestjs/common';
import { DBService } from "./db/db.service";
import { NewsModule } from "./news/news.module";
import * as dotenv from 'dotenv';
import { BullModule } from "@nestjs/bullmq";
import { RedisModule } from "@smartlens/backend/dist/redis/redis.module";


dotenv.config();

const redisPort = parseInt((process.env.REDIS_PORT ?? "6379"), 10);
const redisHost = process.env.REDIS_HOST ?? "localhost";

@Module({
  imports: [RedisModule, NewsModule, BullModule.forRoot({
    connection: {
      host: redisHost,
      port: redisPort,
    }
  })],
  providers: [DBService],
})
export class AppModule {
}

