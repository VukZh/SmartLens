import {
  Field,
  ID,
  Resolver,
  Query,
  ObjectType,
  Float,
  Int,
  ResolveField,
  Parent,
  registerEnumType,
  InputType, Args,
} from '@nestjs/graphql';
import { DBService } from '../db/db.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { Inject, UseGuards } from '@nestjs/common';
import { GqlAuthOptionalGuard } from '../auth/gql-auth-optional.guard';
import Redis from 'ioredis';
import { calculateVolatility } from "@smartlens/shared";

enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

registerEnumType(SortOrder, { name: 'SortOrder' });

@InputType()
class CoinSortInput {
  @Field()
  field!: string;

  @Field(() => SortOrder)
  order!: SortOrder;
}

@InputType()
class CoinFilterInput {
  @Field(() => Float, { nullable: true })
  minMarketCap?: number;

  @Field(() => Float, { nullable: true })
  maxMarketCap?: number;

  @Field(() => Float, { nullable: true })
  minChange1h?: number;

  @Field(() => Float, { nullable: true })
  maxChange1h?: number;

  @Field(() => Float, { nullable: true })
  minChange24h?: number;

  @Field(() => Float, { nullable: true })
  maxChange24h?: number;

  @Field(() => Float, { nullable: true })
  minChange7d?: number;

  @Field(() => Float, { nullable: true })
  maxChange7d?: number;

  @Field(() => Float, { nullable: true })
  minVolume24h?: number;

  @Field(() => Float, { nullable: true })
  maxVolume24h?: number;

  @Field(() => Float, { nullable: true })
  minVolatility?: number;

  @Field(() => Float, { nullable: true })
  maxVolatility?: number;

  @Field(() => Float, { nullable: true })
  minLiquidity?: number;

  @Field(() => Float, { nullable: true })
  maxLiquidity?: number;

  @Field(() => Boolean, { nullable: true })
  onlyFavorites?: boolean;
}

@InputType()
class CoinPaginationInput {
  @Field(() => Int, { defaultValue: 1 })
  page?: number;

  @Field(() => Int, { defaultValue: 50 })
  limit?: number;
}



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

  @Field(() => Float, {
    nullable: true,
    description: 'How many % currently in circulation',
  })
  circulatingSupplyPercentage?: number;

  @Field(() => Boolean, { nullable: true })
  isFavorite?: boolean;

  @Field(() => Float, { nullable: true })
  marketCapChangePercentage24h?: number;

  @Field(() => [Float], { nullable: true })
  sparkline?: number[];

  @Field(() => Float, { nullable: true })
  currentPrice?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage24h?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage1h?: number;

  @Field(() => Float, { nullable: true })
  priceChangePercentage7d?: number;

  @Field(() => Float, { nullable: true })
  marketCap?: number;

  @Field(() => Float, { nullable: true })
  volume24h?: number;

  @Field(() => Float, { nullable: true })
  fdv?: number;

  @Field(() => Float, { nullable: true })
  high24h?: number;

  @Field(() => Float, { nullable: true })
  low24h?: number;

  @Field(() => Float, { nullable: true })
  volatility?: number;

  @Field(() => Float, {
    nullable: true,
    description: 'Volume to market cap ratio',
  })
  liquidityIndex?: number;
}

@ObjectType()
class PaginatedCoins {
  @Field(() => [Coin])
  items!: Coin[];

  @Field(() => Int)
  totalCount!: number;
}


@Resolver(() => Coin)
export class CoinResolver {
  constructor(
    private db: DBService,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
  ) {}

  @Query(() => PaginatedCoins)
  @UseGuards(GqlAuthOptionalGuard)
  async getCoins(
    @CurrentUser() user: any,
    @Args('pagination', {nullable: true}) pagination?: CoinPaginationInput,
    @Args('filter', {nullable: true}) filter?: CoinFilterInput,
    @Args('sort', {nullable: true}) sort?: CoinSortInput,
  ) {

    const paramHash = Buffer.from(JSON.stringify({ pagination, filter, sort })).toString('base64');
    const cachedKey = user ? `coins:user:${user.id}:${paramHash}` : `coins:guest:${paramHash}`;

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

    const where: any = {};
    if (filter) {
      if (filter.minMarketCap || filter.maxMarketCap) {
        where.marketCap = { gte: filter.minMarketCap, lte: filter.maxMarketCap };
      }

      if (filter.minChange1h || filter.maxChange1h) {
        where.priceChangePercentage1h = { gte: filter.minChange1h, lte: filter.maxChange1h };
      }

      if (filter.minChange24h || filter.maxChange24h) {
        where.priceChangePercentage24h = { gte: filter.minChange24h, lte: filter.maxChange24h };
      }

      if (filter.minChange7d || filter.maxChange7d) {
        where.priceChangePercentage7d = { gte: filter.minChange7d, lte: filter.maxChange7d };
      }

      if (filter.minVolume24h || filter.maxVolume24h) {
        where.volume24h = { gte: filter.minVolume24h, lte: filter.maxVolume24h };
      }

      if (filter.minLiquidity || filter.maxLiquidity) {
        where.liquidityIndex = { gte: filter.minLiquidity, lte: filter.maxLiquidity };
      }

      if (filter.minVolatility || filter.maxVolatility) {
        where.volatility = { gte: filter.minVolatility, lte: filter.maxVolatility };
      }

      if (filter.onlyFavorites && user) {
        where.favorites = {
          some: {
            userId: user.id,
          },
        }
      }
    }

    const page = pagination?.page || 1;
    const limit = pagination?.limit || 50;
    const skip = (page - 1) * limit;

    const totalCount = await this.db.coin.count({ where });

    const coins = await this.db.coin.findMany({
      where,
      orderBy: sort ? {
        [sort.field]: sort.order,
      } : { marketCapRank: 'asc' },
      skip,
      take: limit,
    });
    let favoriteIds: Set<string> = new Set();
    if (user) {
      const favorites = await this.db.favorite.findMany({
        where: {
          userId: user.id,
        },
        select: { coinId: true },
      });
      favoriteIds = new Set(favorites.map((fav) => fav.coinId));
    }
    let items = coins.map((coin) => {
      return {
        ...coin,
        isFavorite: favoriteIds.has(coin.id),
      };
    });

    const result = { items, totalCount };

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


