import { Module } from "@nestjs/common";
import { BinanceSymbolService } from "./binance-symbol.service";
import { BinanceKlinesService } from "./binance-klines.service";

@Module({
  providers: [BinanceSymbolService, BinanceKlinesService],
  exports: [BinanceSymbolService, BinanceKlinesService],
})

export class OhlcvtModule {}
