import { Injectable, Logger } from '@nestjs/common';
import * as dotenv from "dotenv";
import { Field, Float, ObjectType } from '@nestjs/graphql';


dotenv.config();

@ObjectType()
export class Candle {
  @Field(() => Float) time!: number;
  @Field(() => Float) open!: number;
  @Field(() => Float) high!: number;
  @Field(() => Float) low!: number;
  @Field(() => Float) close!: number;
  @Field(() => Float) volume!: number;
}

const BINANCE_FUTURES_URL  = process.env.BINANCE_FUTURES_URL  || "https://fapi.binance.com";

@Injectable()
export class BinanceKlinesService {

  private logger = new Logger(BinanceKlinesService.name);

  async fetchKlines(symbol: string, interval: string, limit: number = 500): Promise<Candle[]> {
    try {
      const url = `${BINANCE_FUTURES_URL}/fapi/v1/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) {
        this.logger.error(`Binance klines error: ${response.status}, ${symbol}, ${interval}`);
        return [];
      }
      const data = await response.json();
      return data.map((k: any[]) => ({
        time: Math.floor(k[0] / 1000),
        open: parseFloat(k[1]),
        high: parseFloat(k[2]),
        low: parseFloat(k[3]),
        close: parseFloat(k[4]),
        volume: parseFloat(k[5]),
      }));
    } catch (error) {
      this.logger.error(`Error fetching klines: ${symbol}, ${interval}`);
      return [];
    }
  }

}
