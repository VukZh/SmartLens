import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import * as dotenv from "dotenv";
import { Cron, CronExpression } from "@nestjs/schedule";

dotenv.config();

const BINANCE_FUTURES_URL  = process.env.BINANCE_FUTURES_URL  || "https://fapi.binance.com";

@Injectable()
export class BinanceSymbolService implements OnModuleInit {

  private readonly logger = new Logger(BinanceSymbolService.name);

  private usdtSymbols = new Set<string>();

  async onModuleInit() {
    await this.loadSymbols();
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async refreshSymbols() {
    await this.loadSymbols();
  }


  resolve(coinSymbol: string|null|undefined): string|null {
    if (!coinSymbol) return null;

    const candidate = `${coinSymbol.toUpperCase()}USDT`;
    return this.usdtSymbols.has(candidate) ? candidate : null;
  }

  private async loadSymbols() {
    try {


      const result = await fetch(`${BINANCE_FUTURES_URL}/fapi/v1/exchangeInfo`, {signal: AbortSignal.timeout(15000)});

      if (!result.ok) {
        this.logger.error(`Binance exchangeInfo error: ${result.status}`);
        return;
      }

      const data = await result.json();
      const next = new Set<string>();
      for (const symbol of data.symbols ?? []) {
        if (symbol.quoteAsset === "USDT" && symbol.status === "TRADING" && symbol.contractType === "PERPETUAL") {
          next.add(symbol.symbol);
        }
      }

      if (next.size > 0) {
        this.usdtSymbols = next;
        this.logger.log(`Loaded ${this.usdtSymbols.size} USDT symbols from Binance API`);
      }

    } catch (error: any) {
      this.logger.error(`Binance exchangeInfo error: ${error?.message ?? error}`);
    }
  }

}
