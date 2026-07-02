import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import YahooFinance from 'yahoo-finance2';
import { DBService } from '../db/db.service';

import dotenv from 'dotenv';
import { Cron, CronExpression } from "@nestjs/schedule";


dotenv.config()

const fngUrl = process.env.FNG_URL || '';

@Injectable()
export class MacroService implements OnModuleInit {
  private readonly logger = new Logger(MacroService.name);

  constructor(private db: DBService) {
  }

  async onModuleInit() {
    try {
      await this.updateMacroData();
    } catch (e: any) {
      this.logger.error(`Initial macro sync failed: ${e.message}`);
    }
  }

  @Cron(CronExpression.EVERY_2_HOURS)
  async updateMacroData() {
    this.logger.log('🚀 Starting macro data update...');

    let fngValue: number | null = null;
    const marketData: any = {};

    try {
      this.logger.log('Fetching Fear & Greed...');
      const fngRes = await fetch(fngUrl, {
        signal: AbortSignal.timeout(10000),
        headers: {'User-Agent': 'SmartLens/1.0'}
      });
      const fngJson = (await fngRes.json()) as any;
      if (fngJson?.data?.[0]) {
        fngValue = parseInt(fngJson.data[0].value);
        this.logger.log(`✅ Fear & Greed: ${fngValue}`);
      }
    } catch (e: any) {
      this.logger.error(`⚠️ Fear & Greed fetch failed: ${e.message}`);
    }
    try {
      this.logger.log('Initializing Yahoo Finance...');
      const symbolMap: Record<string, string> = {
        '^GSPC': 'sp500',
        '^NDX': 'nasdaq',
        '^RUT': 'russell',
        'DX-Y.NYB': 'dxy',
        'GC=F': 'gold',
        'CL=F': 'oil',
      };
      const symbols = Object.keys(symbolMap);

      const yahooFinance = new YahooFinance({
        suppressNotices: ['yahooSurvey']
      });

      this.logger.log(`Fetching market data for: ${symbols.join(', ')}`);

      const rawResults: any = await yahooFinance.quote(symbols, {}, {
        validateResult: false,
        fetchOptions: {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
          }
        }
      });
      const quotes = (Array.isArray(rawResults) ? rawResults : [rawResults]) as any[];

      for (const quote of quotes) {
        if (quote && quote.symbol) {
          const fieldName = symbolMap[quote.symbol];
          if (fieldName) {
            marketData[fieldName] = quote.regularMarketPrice;
            this.logger.log(`🔹 ${quote.symbol} (${fieldName}): ${quote.regularMarketPrice}`);
          }
        }
      }
      this.logger.log('✅ Yahoo Finance data fetched.');
    } catch (e: any) {
      this.logger.error(`⚠️ Yahoo Finance sync failed: ${e.message}`);
      if (e.cause) this.logger.error(`Root cause: ${e.cause.message}`);
    }

    try {

      const fngOk = fngValue !== null && !Number.isNaN(fngValue);

      if (Object.keys(marketData).length === 0 && !fngOk) {
        this.logger.warn('No data fetched, skipping DB update.');
        return;
      }

      const updatedData = {
        ...marketData,
        updatedAt: new Date(),
      };

      if (fngOk) {
        updatedData.fearAndGreedIndex = fngValue;
      }

      this.logger.log('Saving to DB...');
      await this.db.globalMacro.upsert({
        where: {id: 'singleton'},
        update: updatedData,
        create: {
          id: 'singleton',
          ...updatedData,
        },
      });
      this.logger.log('✨ All macro data synchronized successfully.');
    } catch (e: any) {
      this.logger.error(`❌ DB Save failed: ${e.message}`);
    }
  }
}
