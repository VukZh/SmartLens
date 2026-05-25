import { Field, ID, Resolver, Query, ObjectType } from '@nestjs/graphql';
import { DBService } from '../db/db.service';

@ObjectType()
class Coin {
  @Field(() => ID)
  id!: string;

  @Field()
  symbol!: string;

  @Field()
  name!: string;
}

@Resolver(() => Coin)
export class CoinResolver {
  constructor(private db: DBService) {}
  @Query(() => [Coin])
  async getCoins() {
    return this.db.coin.findMany();
  }

}


