import { Injectable, OnModuleInit, Logger } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { DBService } from "../db/db.service";
import { lastValueFrom } from "rxjs";
import { AxiosResponse } from "axios";
import { Cron, CronExpression } from "@nestjs/schedule";
import dotenv from "dotenv";

dotenv.config();

const coingeckoApiUrl = process.env.COINGECKO_API_URL || "";

@Injectable()
export class CryptoService implements OnModuleInit {

  private readonly logger = new Logger(CryptoService.name);
  private readonly CoinGeckoUrl = coingeckoApiUrl;

  constructor(private readonly httpService: HttpService, private readonly db: DBService) {
  }

  async onModuleInit() {
    this.logger.log("CryptoService initialized... Getting data from CoinGecko API");
    await this.getTopCoins();
  }

  @Cron(CronExpression.EVERY_5_MINUTES)
  async getTopCoins() {
    try {
      this.logger.log("Getting top coins from CoinGecko API");
      const {data} = await lastValueFrom<AxiosResponse<any>>(
        this.httpService.get(`${this.CoinGeckoUrl}/coins/markets`, {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 100,
            page: 1,
            sparkline: true,
            price_change_percentage: '1h,24h,7d',
          },
        }) as any
      );
      this.logger.log("Top coins data received from CoinGecko API", data.length);

      for (const coinData of data) {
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
          },
        });

        // await this.db.marketData.create({
        //   data: {
        //     coin: {
        //       connect: {
        //         id: coinData.id,
        //       },
        //     },
        //     price: coinData.current_price,
        //     marketCap: coinData.market_cap,
        //     fdv: coinData.fully_diluted_valuation || null,
        //     volume24h: coinData.total_volume,
        //     priceChangePercentage24h: coinData.price_change_percentage_24h,
        //     priceChangePercentage1h: coinData.price_change_percentage_1h_in_currency,
        //     priceChangePercentage7d: coinData.price_change_percentage_7d_in_currency,
        //     marketCapRank: coinData.market_cap_rank,
        //     high24h: coinData.high_24h,
        //     low24h: coinData.low_24h,
        //   },
        // })
      }

      const currentTopIds = data.map((coinData: any) => coinData.id);

      await this.db.coin.updateMany({
        where: {
          id: {
            notIn: currentTopIds,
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
            notIn: currentTopIds,
          },
          favorites: {
            none: {}
          },
          alerts: {
            none: {}
          }
        },
      });

      this.logger.log("Top coins data saved to database");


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
