import { Args, Query, Resolver } from '@nestjs/graphql';
import { KlinesCacheService } from './klines-cache.service';
import { Candle } from "./binance-klines.service";

@Resolver()
export class KlinesResolver {
  constructor(private readonly klinesService: KlinesCacheService) {}

  @Query(() => [Candle])
  async coinKlines(
    @Args('symbol') symbol: string,
    @Args('interval') interval: string,
  ): Promise<Candle[]> {
    return this.klinesService.getKlines(symbol, interval);
  }
}
