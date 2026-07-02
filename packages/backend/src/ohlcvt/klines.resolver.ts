import { Args, Query, Resolver } from '@nestjs/graphql';
import { KlinesCacheService } from './klines-cache.service';
import { Candle } from './binance-klines.service';
import { BinanceSymbolService } from './binance-symbol.service';

@Resolver()
export class KlinesResolver {
  constructor(
    private readonly klinesService: KlinesCacheService,
    private readonly symbols: BinanceSymbolService,
  ) {}

  @Query(() => [Candle])
  async coinKlines(
    @Args('symbol') symbol: string,
    @Args('interval') interval: string,
  ): Promise<Candle[]> {
    return this.klinesService.getKlines(symbol, interval);
  }

  @Query(() => [String])
  async chartableSymbols(
    @Args('symbols', { type: () => [String] }) symbols: string[],
  ) {
    const checks = await Promise.all(
      symbols.map(async (symbol) => ({
        symbol,
        ok: !!(await this.symbols.resolve(symbol)),
      })),
    );
    return checks.filter((check) => check.ok).map((check) => check.symbol);
  }
}
