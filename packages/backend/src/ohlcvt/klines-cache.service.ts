import { Injectable, Logger } from '@nestjs/common';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { BinanceSymbolService } from './binance-symbol.service';
import Redis from 'ioredis';
import { BinanceKlinesService, Candle } from './binance-klines.service';

const TTL_SECONDS = 60;
const ALLOWED_INTERVALS = new Set(['5m', '1h', '4h', '1d']);

@Injectable()
export class KlinesCacheService {
  private logger = new Logger(KlinesCacheService.name);

  constructor(
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
    private readonly symbols: BinanceSymbolService,
    private readonly klines: BinanceKlinesService,
  ) {}

  async getKlines(coinSymbol: string, interval: string): Promise<Candle[]> {

    if (!ALLOWED_INTERVALS.has(interval)) {
      this.logger.error(`Invalid interval: ${interval}`);
      return [];
    }

    const symbol = await this.symbols.resolve(coinSymbol);
    if (!symbol) {
      this.logger.error(`Invalid symbol: ${coinSymbol}`);
      return [];
    }

    const cacheKey = `klines:${symbol}:${interval}`;

    try {
      const cachedData = await this.redis.get(cacheKey);
      if (cachedData) {
        return JSON.parse(cachedData) as Candle[];
      }
    } catch (error) {
      this.logger.error(`Error retrieving klines from cache: ${error}`);
    }

    const candles  = await this.klines.fetchKlines(symbol, interval, 500);

    if (candles .length > 0) {
      try {
        await this.redis.set(cacheKey, JSON.stringify(candles ), 'EX', TTL_SECONDS);
      } catch (error) {
        this.logger.error(`Error caching klines: ${error}`);
      }
    }

    return candles ;


  }
}
