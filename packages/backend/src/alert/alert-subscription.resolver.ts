import { Field, ObjectType, Resolver, Subscription } from "@nestjs/graphql";
import { Inject } from "@nestjs/common";
import { PubSub } from "graphql-subscriptions";

@ObjectType()
export class AlertFired {
  @Field() symbol!: string;
  @Field() condition!: string;
  @Field() value!: number;
  @Field() price!: number;
}


@Resolver()
export class AlertSubscriptionResolver {
  constructor(@Inject('PUB_SUB') private readonly pubSub: PubSub) {}

  @Subscription(() => AlertFired, {
    filter: (payload, _variables, context) => {
      return payload.alertFired.userId === context?.extra?.user?.id;
    }
  })
  alertFired() {
    return this.pubSub.asyncIterableIterator('alertFired');
  }
}

