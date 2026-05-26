import {
  Field,
  ID,
  Resolver,
  Query,
  ObjectType,
  Float,
  Int,
} from '@nestjs/graphql';
import { DBService } from '../db/db.service';

@ObjectType()
class Coin {
  @Field(() => ID)
  id!: string;

  @Field()
  symbol!: string;

  @Field()
  name!: string;

  @Field({ nullable: true })
  image?: string;

  @Field(() => Float, { nullable: true })
  totalSupply?: number;

  @Field(() => Float, { nullable: true })
  circulatingSupply?: number;

  @Field(() => Float, { nullable: true })
  ath?: number;

  @Field(() => Float, { nullable: true })
  atl?: number;

  @Field(() => MarketData, { nullable: true })
  latestMarketData?: any;
}

@ObjectType()
class MarketData {
  @Field(() => Float, { nullable: true })
  price?: number;

  @Field(() => Float, { nullable: true })
  marketCap?: number;

  @Field(() => Float, { nullable: true })
  volume24h?: number;

  @Field(() => Float, { nullable: true })
  openInterest?: number;

  @Field(() => Float, { nullable: true })
  buyVolume?: number;

  @Field(() => Float, { nullable: true })
  sellVolume?: number;

  @Field(() => Float, { nullable: true })
  priceChange24h?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage24h?: number;

  @Field(() => Int, { nullable: true })
  marketCapRank?: number;

  @Field(() => Float, { nullable: true })
  high24h?: number;

  @Field(() => Float, { nullable: true })
  low24h?: number;
}

@Resolver(() => Coin)
export class CoinResolver {
  constructor(private db: DBService) {}

  @Query(() => [Coin])
  async getCoins() {
    const coins = await this.db.coin.findMany({
      include: {
        marketDatas: {
          orderBy: {
            timestamp: 'desc',
          },
          take: 1,
        },
      },
    });
    return coins
      .map((coin) => {
        return {
          ...coin,
          latestMarketData: coin.marketDatas[0] || null,
        };
      })
      .sort(
        (a, b) =>
          (a.latestMarketData?.marketCapRank || 999999999999) -
          (b.latestMarketData?.marketCapRank || 999999999999),
      );
  }
}
