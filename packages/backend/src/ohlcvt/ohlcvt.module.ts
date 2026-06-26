import { Module } from "@nestjs/common";
import { BinanceSymbolService } from "./binance-symbol.service";
import { BinanceKlinesService } from "./binance-klines.service";
import { KlinesCacheService } from "./klines-cache.service";
import { KlinesResolver } from "./klines.resolver";

@Module({
  providers: [BinanceSymbolService, BinanceKlinesService, KlinesCacheService, KlinesResolver],
  exports: [BinanceSymbolService, BinanceKlinesService],
})

export class OhlcvtModule {}
