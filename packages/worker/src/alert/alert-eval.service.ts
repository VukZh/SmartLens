import { Inject, Injectable, Logger } from "@nestjs/common";
import { DBService } from "../db/db.service";
import { InjectQueue } from "@nestjs/bullmq";
import { Queue } from "bullmq";
import Redis from "ioredis";

@Injectable()
export class AlertEvalService {
  private logger = new Logger(AlertEvalService.name);

  constructor(
    private readonly db: DBService,
    @InjectQueue("notifications") private readonly notifications: Queue,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
  ) {
  }

  async run() {
    const alerts = await this.db.alert.findMany({
      where: {active: true},
      include: {coin: true, user: true},
    });

    for (const alert of alerts) {
      const price = alert.coin?.currentPrice;
      if (!price) continue;
      const hit = alert.condition === "ABOVE" ? price >= alert.value : price <= alert.value;
      if (!hit) continue;
      const updated = await this.db.alert.updateMany({
        where: {id: alert.id, active: true},
        data: {triggeredAt: new Date(), active: false},
      });
      if (updated.count === 0) continue;

      await this.redis.publish('alerts:fired', JSON.stringify({
        userId: alert.userId,
        symbol: alert.symbol,
        condition: alert.condition,
        value: alert.value,
        price,
      }));

      if (alert.user?.telegramChatId) {
        await this.notifications.add("alert", {
          telegramChatId: alert.user.telegramChatId,
          symbol: alert.symbol,
          condition: alert.condition,
          value: alert.value,
          price,
        }, {
          attempts: 3,
          backoff: {
            type: 'exponential',
            delay: 2000,
          },
          removeOnComplete: true,
        });
      } else {
        this.logger.warn(`No telegram chat id for ${alert.id}`);
      }
      this.logger.log(`Alert fired: ${alert.symbol} ${alert.condition} ${alert.value} (price ${price})`);
    }

  }
}
