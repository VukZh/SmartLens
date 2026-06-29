import { Injectable, OnModuleInit, Logger, Inject } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { DBService } from "../db/db.service";
import { lastValueFrom } from "rxjs";
import { AxiosResponse } from "axios";
import { Cron, CronExpression } from "@nestjs/schedule";
import dotenv from "dotenv";
import { calculateLiquidity, calculateVolatility } from "@smartlens/shared";
import Redis from "ioredis";
import { AlertEvalService } from "../alert/alert-eval.service";

dotenv.config();

const coingeckoApiUrl = process.env.COINGECKO_API_URL || "";

@Injectable()
export class CryptoService implements OnModuleInit {

  private readonly logger = new Logger(CryptoService.name);
  private readonly CoinGeckoUrl = coingeckoApiUrl;

  constructor(
    private readonly httpService: HttpService,
    private readonly db: DBService,
    @Inject('REDIS_CLIENT',
    ) private readonly redis: Redis,
    private readonly alertEval: AlertEvalService,
  ) {
  }

  async onModuleInit() {
    this.logger.log("CryptoService initialized... Getting data from CoinGecko API");
    await this.getTopCoins();
  }

  @Cron(CronExpression.EVERY_5_MINUTES)
  async getTopCoins() {
    try {
      this.logger.log("Getting top coins from CoinGecko API");

      const allFetchedIds: string[] = [];
      const PAGES = 4;
      const PER_PAGE = 250;

      for (let page = 1; page <= PAGES; page++) {
        this.logger.log(`Getting page ${page} of top coins from CoinGecko API`);

        const {data} = await lastValueFrom<AxiosResponse<any>>(
          this.httpService.get(`${this.CoinGeckoUrl}/coins/markets`, {
            params: {
              vs_currency: 'usd',
              order: 'market_cap_desc',
              per_page: PER_PAGE,
              page: page,
              sparkline: true,
              price_change_percentage: '1h,24h,7d',
            },
          }) as any
        );

        for (const coinData of data) {

          allFetchedIds.push(coinData.id);

          const volatility = calculateVolatility(coinData.high_24h, coinData.low_24h, coinData.current_price)

          const liquidityIndex = calculateLiquidity(coinData.total_volume, coinData.market_cap)

          await this.db.coin.upsert({
            where: {id: coinData.id},
            update: {
              name: coinData.name,
              symbol: coinData.symbol,
              image: coinData.image,
              currentPrice: coinData.current_price,
              priceChangePercentage24h: coinData.price_change_percentage_24h,
              priceChangePercentage1h: coinData.price_change_percentage_1h_in_currency,
              priceChangePercentage7d: coinData.price_change_percentage_7d_in_currency,
              fdv: coinData.fully_diluted_valuation,
              marketCap: coinData.market_cap,
              high24h: coinData.high_24h,
              low24h: coinData.low_24h,
              volume24h: coinData.total_volume,
              totalSupply: coinData.total_supply,
              maxSupply: coinData.max_supply,
              circulatingSupply: coinData.circulating_supply,
              marketCapRank: coinData.market_cap_rank,
              ath: coinData.ath,
              atl: coinData.atl,
              marketCapChangePercentage24h: coinData.market_cap_change_percentage_24h,
              sparkline: coinData.sparkline_in_7d?.price || [],
              volatility,
              liquidityIndex,

            },
            create: {
              id: coinData.id,
              name: coinData.name,
              symbol: coinData.symbol,
              image: coinData.image,
              currentPrice: coinData.current_price,
              priceChangePercentage24h: coinData.price_change_percentage_24h,
              priceChangePercentage1h: coinData.price_change_percentage_1h_in_currency,
              priceChangePercentage7d: coinData.price_change_percentage_7d_in_currency,
              fdv: coinData.fully_diluted_valuation,
              marketCap: coinData.market_cap,
              high24h: coinData.high_24h,
              low24h: coinData.low_24h,
              volume24h: coinData.total_volume,
              totalSupply: coinData.total_supply,
              maxSupply: coinData.max_supply,
              circulatingSupply: coinData.circulating_supply,
              marketCapRank: coinData.market_cap_rank,
              ath: coinData.ath,
              atl: coinData.atl,
              marketCapChangePercentage24h: coinData.market_cap_change_percentage_24h,
              sparkline: coinData.sparkline_in_7d?.price || [],
              volatility,
              liquidityIndex,
            },
          });
        }

        await this.db.coin.updateMany({
          where: {
            id: {
              notIn: allFetchedIds,
            },
            marketCapRank: {
              not: null,
            }
          },
          data: {
            marketCapRank: null,
          },
        });

        await this.db.coin.deleteMany({
          where: {
            id: {
              notIn: allFetchedIds,
            },
            favorites: {
              none: {}
            },
            alerts: {
              none: {}
            }
          },
        });

      }

      this.logger.log("Top coins data saved to database");

      try {
        const keys = await this.redis.keys('coins:*');
        if (keys.length > 0) {
          await this.redis.del(...keys);
        }
      } catch (err) {
        this.logger.error("Error deleting old coins data from Redis", err);
      }

      await this.alertEval.run();

    } catch (e) {
      this.logger.error("Error getting top coins data", e);
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async cleanupOldData() {
    this.logger.log("Cleaning up market data older than 7 days...");
    const deleted = await this.db.marketData.deleteMany({
      where: {
        timestamp: {
          lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        }
      }
    });
    this.logger.log(`Deleted ${deleted.count} old market data records.`);
  }

}
