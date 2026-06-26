import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { BinanceSymbolService } from "./ohlcvt/binance-symbol.service";
import { BinanceKlinesService } from "./ohlcvt/binance-klines.service";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe())

  const sym = app.get(BinanceSymbolService);
  const klines = app.get(BinanceKlinesService);
  console.log("resolve btc ->", await sym.resolve("btc"));
  console.log("candles ->", (await klines.fetchKlines("BTCUSDT", "1h", 3)));

  await app.listen(3000);
}
bootstrap();
