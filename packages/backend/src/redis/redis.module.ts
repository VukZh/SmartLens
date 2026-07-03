import { Global, Module, Logger } from "@nestjs/common";
import * as dotenv from "dotenv";
import Redis from "ioredis";

dotenv.config();

const redisPort = parseInt((process.env.REDIS_PORT ?? "6379") , 10);
const redisHost = process.env.REDIS_HOST ?? "localhost";


@Global()
@Module({
  providers: [{
    provide: 'REDIS_CLIENT',
    useFactory: () => {
      const logger = new Logger('RedisModule');
      const redis = new Redis({
        host: redisHost,
        port: redisPort,
      });

      redis.on('connect', () => {
        logger.log('Successfully connected to Redis');
      });
      redis.on('error', (err) => {
        logger.error(`Redis connection error: ${err}`);
      });

      return redis;
    },
  }],
  exports: ['REDIS_CLIENT'],
})

export class RedisModule {}
