import { Injectable, Logger, OnModuleInit } from "@nestjs/common";

import dotenv from 'dotenv';
import { DBService } from "../db/db.service";
import { HttpService } from "@nestjs/axios";
import { Cron, CronExpression } from "@nestjs/schedule";
import { lastValueFrom } from "rxjs";

dotenv.config();

const economicCalendarUrl = process.env.ECONOMIC_CALENDAR_URL || '';

@Injectable()
export class EconomicCalendarService implements OnModuleInit {

  private readonly logger = new Logger(EconomicCalendarService.name);

  constructor(private readonly db: DBService, private readonly httpService: HttpService) {
  }

  async onModuleInit() {
    await this.fetchEconomicCalendar();
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async fetchEconomicCalendar() {
    try {
      this.logger.log('Fetching economic calendar...');

      const {data} = await lastValueFrom(this.httpService.get(economicCalendarUrl));
      const highImpactEvents = data.filter((event: any) => (event.impact === 'High' || event.impact === 'Medium') && event.country === 'USD');

      this.logger.log(`Fetched economic calendar data: `, highImpactEvents.length);

      for (const event of highImpactEvents) {
        await this.db.economicEvent.upsert({
          where: {
            title_date: {
              title: event.title,
              date: new Date(event.date)
            }
          },
          update: {
            impact: event.impact,
            forecast: event.forecast,
            previous: event.previous
          },
          create: {
            title: event.title,
            country: event.country,
            date: new Date(event.date),
            impact: event.impact,
            forecast: event.forecast,
            previous: event.previous
          }
        },
        )
      }

      await this.db.economicEvent.deleteMany({
        where: {
          date: {
            lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          }
        }
      })

      this.logger.log('Economic calendar data fetched successfully')

    } catch (error) {
      this.logger.error(`Error fetching economic calendar data: ${error}`);
    }
  }
}
