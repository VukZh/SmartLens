import {
  Args,
  Field,
  ID,
  Mutation,
  ObjectType,
  Query,
  registerEnumType,
  Resolver,
} from '@nestjs/graphql';
import type { AlertCondition as DbAlertCondition } from "@smartlens/shared";
import { DBService } from "../db/db.service";
import { CurrentUser } from "../auth/current-user.decorator";
import { GqlAuthGuard } from "../auth/gql-auth.guard";
import { NotFoundException, UseGuards } from '@nestjs/common';

export enum AlertCondition {
  ABOVE = "ABOVE",
  BELOW = "BELOW",
}

registerEnumType(AlertCondition, { name: "AlertCondition" })

@ObjectType()
class AlertType {
  @Field(() => ID) id!: string;
  @Field() symbol!: string;
  @Field(() => AlertCondition) condition!: AlertCondition;
  @Field() value!: number;
  @Field() active!: boolean;
  @Field(() => String, { nullable: true }) coinId?: string;
  @Field(() => Date, { nullable: true }) triggeredAt?: Date;
  @Field(() => Date) createdAt!: Date;
}

@Resolver()
export class AlertResolver {

  constructor(private db: DBService) {}

  @Query(() => [AlertType])
  @UseGuards(GqlAuthGuard)
  async alerts(@CurrentUser() user: any) {
    return this.db.alert.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Mutation(() => AlertType)
  @UseGuards(GqlAuthGuard)

  async createAlert(
    @CurrentUser() user: any,
    @Args("coinId") coinId: string,
    @Args("condition", { type: () => AlertCondition }) condition: AlertCondition,
    @Args("value") value: number,
  ) {
    const coin = await this.db.coin.findUnique({ where: { id: coinId } });
    if (!coin) throw new NotFoundException("Coin not found");

    return this.db.alert.create({
      data: {
        userId: user.id,
        coinId: coin.id,
        symbol: coin.symbol,
        condition: condition as unknown as DbAlertCondition,
        value,
        active: true,
      },
    });

  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deleteAlert(@CurrentUser() user: any, @Args("id") id: string) {
    if (!id) return false;
    const res = await this.db.alert.deleteMany({ where: { id, userId: user.id } });
    return res.count > 0;
  }


}
