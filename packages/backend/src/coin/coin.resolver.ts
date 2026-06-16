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
import { CurrentUser } from "../auth/current-user.decorator";
import { Inject, UseGuards } from '@nestjs/common';
import { GqlAuthOptionalGuard } from "../auth/gql-auth-optional.guard";
import Redis from "ioredis";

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

  @Field(() => Float, { nullable: true, description: 'How many % currently in circulation' })
  circulatingSupplyPercentage?: number;

  @Field(() => MarketData, { nullable: true })
  latestMarketData?: any;

  @Field(() => Boolean, { nullable: true })
  isFavorite?: boolean;

  @Field(() => Float, { nullable: true })
  marketCapChangePercentage24h?: number;

  @Field(() => [Float], { nullable: true })
  sparkline?: number[];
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
}

@Resolver(() => Coin)
export class CoinResolver {
  constructor(private db: DBService, @Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  @Query(() => [Coin])
  @UseGuards(GqlAuthOptionalGuard)
  async getCoins(@CurrentUser() user: any) {

    const cachedKey = user ? `coins:user:${user.id}` : 'coins:guest';

    try {
      const cachedCoins = await this.redis.get(cachedKey);
      if (cachedCoins) {
        const parsed = JSON.parse(cachedCoins);
        console.log(`--- Cache Hit for ${user ? 'User' : 'Guest'} ---`);
        return parsed;
      }
    } catch (error) {
      console.error('Redis get error:', error);
    }

    const coins = await this.db.coin.findMany({orderBy: {
        marketCapRank: 'asc',
      }
    });
    let favoriteIds: Set<string> = new Set()
    if (user) {
      const favorites = await this.db.favorite.findMany({
        where: {
          userId: user.id,
        },
        select: { coinId: true },
      });
      favoriteIds = new Set(favorites.map((fav) => fav.coinId));
    }
    const result = coins
      .map((coin) => {
        return {
          ...coin,
          isFavorite: favoriteIds.has(coin.id),
          latestMarketData: {
            price: coin.currentPrice,
            marketCap: coin.marketCap,
            volume24h: coin.volume24h,
            priceChangePercentage24h: coin.priceChangePercentage24h,
            priceChangePercentage1h: coin.priceChangePercentage1h,
            priceChangePercentage7d: coin.priceChangePercentage7d,
            fdv: coin.fdv,
            marketCapRank: coin.marketCapRank,
            high24h: coin.high24h,
            low24h: coin.low24h,
          },
        };
      })

    try {
      await this.redis.set(cachedKey, JSON.stringify(result), 'EX', 60);
    } catch (error) {
      console.error('Redis set error:', error);
    }

    return result;
  }

  @ResolveField(() => Float, { nullable: true })
  async circulatingSupplyPercentage(@Parent() coin: any) {
    const total = coin?.maxSupply || coin?.totalSupply;
    if (!total || !coin.circulatingSupply) return 0;
    return (coin.circulatingSupply / total) * 100;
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

}





