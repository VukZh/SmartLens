import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import * as dotenv from 'dotenv';


dotenv.config();
const TG_BOT_TOKEN = process.env.TG_BOT_TOKEN ?? '';


@Processor('notifications')
export class NotificationProcessor extends WorkerHost {
  private readonly logger = new Logger(NotificationProcessor.name);
  async process (job: Job) {
    const { telegramChatId, symbol, condition, value, price } = job.data;
    if (!telegramChatId) {
      this.logger.warn('Telegram chat ID is missing for job', job.id);
      return;
    }

    const arrow = condition === 'ABOVE' ? '↑' : '↓';
    const text = `🔔 Price alert\n${String(symbol).toUpperCase()} ${arrow} ${value}\nCurrent: ${price}`;
    const res = await fetch(
      `https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
        }),
      });

    if (!res.ok) {
      const data = await res.text();
      this.logger.error(`Telegram HTTP ${res.status}: ${data}`);
      throw new Error(`Telegram HTTP ${res.status}: ${data}`);
    }
    this.logger.log(`Telegram message sent: ${text} to ${telegramChatId}`);

  }
}

