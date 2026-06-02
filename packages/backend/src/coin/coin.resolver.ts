import {
  Field,
  ID,
  Resolver,
  Query,
  ObjectType,
  Float,
  Int,
  ResolveField,
  Parent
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
  maxSupply?: number;

  @Field(() => Float, { nullable: true })
  circulatingSupply?: number;

  @Field(() => Float, { nullable: true })
  marketCapRank?: number;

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
  fdv?: number;

  @Field(() => Float, { nullable: true })
  volume24h?: number;

  @Field(() => Float, { nullable: true })
  openInterest?: number;

  @Field(() => Float, { nullable: true })
  buyVolume?: number;

  @Field(() => Float, { nullable: true })
  sellVolume?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage24h?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage1h?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage7d?: number;

  @Field(() => Int, { nullable: true })
  marketCapRank?: number;

  @Field(() => Float, { nullable: true })
  high24h?: number;

  @Field(() => Float, { nullable: true })
  low24h?: number;

  @Field(() => Float, { nullable: true, description: 'Volume to market cap ratio (Liquidity index)' })
  liquidityIndex?: number;

  @Field(() => Float, { nullable: true, description: 'How many % currently in circulation' })
  circulatingSupplyPercentage?: number;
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

@Resolver(() => MarketData)
export class MarketDataResolver {
  constructor(private db: DBService) {}

  @ResolveField(() => Float, { nullable: true })
  liquidityIndex (@Parent() marketData: MarketData) {
    if (!marketData.marketCap || !marketData.volume24h || marketData.marketCap === 0) return 0;
    return marketData.volume24h/ marketData.marketCap;
  }

  @ResolveField(() => Float, { nullable: true })
  async circulatingSupplyPercentage(@Parent() marketData: any) {
    const coin = await this.db.coin.findUnique({
      where: { id: marketData.coinId },
    });

    const total = coin?.maxSupply || coin?.totalSupply;

    if (!total || total === 0) return 0;

    if (!coin || !coin.totalSupply || !coin.circulatingSupply || total === 0) return 0;
    return (coin.circulatingSupply / total) * 100;
  }

}





