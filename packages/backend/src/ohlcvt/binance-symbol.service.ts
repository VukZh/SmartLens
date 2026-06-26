import { Injectable, Logger } from '@nestjs/common';
import * as dotenv from 'dotenv';

dotenv.config();

const BINANCE_FUTURES_URL =
  process.env.BINANCE_FUTURES_URL || 'https://fapi.binance.com';

@Injectable()
export class BinanceSymbolService {
  private readonly logger = new Logger(BinanceSymbolService.name);

  private cache = new Map<string, string | null>();

  async resolve(coinSymbol: string | null | undefined): Promise<string | null> {
    if (!coinSymbol) return null;

    const base = coinSymbol.toUpperCase();
    if (this.cache.has(base)) return this.cache.get(base)!;

    const candidate = `${base}USDT`;
    const exists = await this.symbolExists(candidate);

    if (exists === null) return null;
    const result = exists ? candidate : null;
    this.cache.set(base, result);
    return result;
  }

  private async symbolExists(
    symbol: string,
  ): Promise<boolean | null> {
    const url = `${BINANCE_FUTURES_URL}/fapi/v1/ticker/price?symbol=${symbol}`;

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(5000) });

        if (res.ok) {
          const data: any = await res.json();
          return !!data?.price;
        }
        if (res.status === 400) return false;
        this.logger.warn(
          `ticker HTTP ${res.status} (${symbol}), attempt ${attempt}`,
        );
      } catch (e: any) {
        this.logger.warn(
          `ticker check error (${symbol}): ${e?.cause?.code ?? e?.message ?? e}`,
        );
      }

      if (attempt < 2)
        await new Promise((r) => setTimeout(r, 1000));

    }

    this.logger.error(`ticker check gave up (${symbol})`);
    return null;
  }
}
