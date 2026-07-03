import { Args, Field, ID, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { AiService } from "./ai.service";
import { DBService } from "../db/db.service";

@ObjectType()
class NewsSource {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;

  @Field()
  url!: string;

  @Field()
  isActive!: boolean;
}


@Resolver()
export class NewsSourceResolver {
  constructor(private db: DBService) {}

  @Query(() => [NewsSource])
  async getNewsSources() {
    return await this.db.newsSource.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  @Mutation(() => NewsSource)
  async addNewsSource(@Args('name') name: string, @Args('url') url: string) {
    return await this.db.newsSource.create({
      data: {
        name,
        url,
        isActive: true,
      },
    });
  }

  @Mutation(() => Boolean)
  async deleteNewsSource(@Args('id', { type: () => ID }) id: string) {
    await this.db.newsSource.delete({
      where: {
        id,
      },
    });
    return true;
  }

  @Mutation(() => NewsSource)
  async toggleNewsSource(@Args('id', { type: () => ID }) id: string) {
    const newsSource = await this.db.newsSource.findUnique({
      where: {
        id,
      },
    });
    if (!newsSource) return null;
    return await this.db.newsSource.update({
      where: {
        id,
      },
      data: {
        isActive: !newsSource.isActive,
      },
    });
  }

}
