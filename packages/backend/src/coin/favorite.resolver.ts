import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DBService } from "../db/db.service";
import { UseGuards } from "@nestjs/common";
import { GqlAuthGuard } from "../auth/gql-auth.guard";
import { CurrentUser } from "../auth/current-user.decorator";


@Resolver()
export class FavoriteResolver {
  constructor(private db : DBService) {}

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
      await this.db.favorite.delete({
        where: {
          userId_coinId: {
            userId: user.id,
            coinId: coinId,
          },
        },
      });
      return false;
    } else {
      await this.db.favorite.create({
        data: {
          userId: user.id,
          coinId: coinId,
        },
      });
      return true;
    }
  }


}

