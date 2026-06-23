import { Module } from "@nestjs/common";
import { BinanceSymbolService } from "./binance-symbol.service";

@Module({
  providers: [BinanceSymbolService],
  exports: [BinanceSymbolService],
})

export class OhlcvtModule {}
