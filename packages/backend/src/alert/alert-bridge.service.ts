import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import Redis from "ioredis";
import { PubSub } from "graphql-subscriptions";
import dotenv from 'dotenv';


dotenv.config();

const redisPort = parseInt((process.env.REDIS_PORT ?? "6379") , 10);
const redisHost = process.env.REDIS_HOST ?? "localhost";

@Injectable()
class AlertBridgeService implements OnModuleInit {

  private logger = new Logger(AlertBridgeService.name);
  private sub!: Redis

  constructor(@Inject('PUB_SUB') private readonly pubSub: PubSub) {
  }

  onModuleInit() {

    this.sub = new Redis({ host: redisHost, port: redisPort });

    this.sub.subscribe("alerts:fired", (err) => {
      if (err) {
        this.logger.error(`subscribe error: ${err.message}`);
      } else {
        this.logger.log('Subscribed to alert channel');
      }
    });

    this.sub.on('message', (_channel, message) => {
      try {
        const data = JSON.parse(message);
        this.pubSub.publish('alertFired', { alertFired: data });
      } catch (err) {
        this.logger.error(`bad message: ${message}`);
      }
    });


  }
}

export default AlertBridgeService

