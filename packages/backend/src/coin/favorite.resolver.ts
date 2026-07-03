import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DBService } from "../db/db.service";
import { Inject, UseGuards } from "@nestjs/common";
import { GqlAuthGuard } from "../auth/gql-auth.guard";
import { CurrentUser } from "../auth/current-user.decorator";
import Redis from "ioredis";


@Resolver()
export class FavoriteResolver {
  constructor(private db : DBService, @Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async toggleFavorite(@Args('coinId') coinId: string, @CurrentUser() user: any) {
    const existingFavorite = await this.db.favorite.findUnique({
      where: {
        userId_coinId: {
          userId: user.id,
          coinId: coinId,
        },
      },
    });

    if (existingFavorite) {
      await this.db.favorite.deleteMany({
        where: {
          userId: user.id,
          coinId: coinId,
        },
      });
    } else {
      await this.db.favorite.create({
        data: {
          userId: user.id,
          coinId: coinId,
        },
      });
    }

    try {
      const keys = await this.redis.keys(`coins:user:${user.id}:*`);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } catch (e) {
      console.error('Redis del error:', e);
    }

    return !existingFavorite;
  }


}

