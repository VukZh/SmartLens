import { Module } from '@nestjs/common';
import * as dotenv from 'dotenv';
import { BullModule } from "@nestjs/bullmq";
import { NotificationProcessor } from "./notification.processor";

dotenv.config();
const redisPort = parseInt((process.env.REDIS_PORT ?? "6379"), 10);
const redisHost = process.env.REDIS_HOST ?? "localhost";

@Module({
  imports: [BullModule.forRoot({
    connection: {
      host: redisHost,
      port: redisPort,
    }
  }), BullModule.registerQueue({name: 'notifications'}),],
  providers: [NotificationProcessor],

})

export class AppModule {}

