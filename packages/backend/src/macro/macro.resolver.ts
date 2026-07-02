import { Field, Float, ID, ObjectType, Query, Resolver, Int } from '@nestjs/graphql';

import { DBService } from '../db/db.service';
import { Inject } from "@nestjs/common";
import Redis from "ioredis";

@ObjectType()
export class EconomicEvent {
  @Field(() => ID) id!: string;
  @Field() title!: string;
  @Field() country!: string;
  @Field() date!: Date;
  @Field() impact!: string;
  @Field({ nullable: true }) forecast?: string;
  @Field({ nullable: true }) previous?: string;
}

@ObjectType()
export class GlobalMacro {
  @Field(() => Int, { nullable: true }) fearAndGreedIndex?: number;
  @Field(() => Float, { nullable: true }) sp500?: number;
  @Field(() => Float, { nullable: true }) nasdaq?: number;
  @Field(() => Float, { nullable: true }) russell?: number;
  @Field(() => Float, { nullable: true }) dxy?: number;
  @Field(() => Float, { nullable: true }) gold?: number;
  @Field(() => Float, { nullable: true }) oil?: number;
  @Field() updatedAt!: Date;
}

@Resolver()
export class MacroResolver {
  constructor(
    private readonly db: DBService,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
  ) {}

  @Query(() => [EconomicEvent])
  async getEconomicCalendar() {

    const cacheKey = 'global:calendar:list';
    const cachedCalendar = await this.redis.get(cacheKey);
    if (cachedCalendar) {
      const parsedCalendar = JSON.parse(cachedCalendar);
      return parsedCalendar.map((event: any) => ({
        ...event,
        date: new Date(event.date),
      }));
    }
    const calendar = await this.db.economicEvent.findMany({
      where: {
        date: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        }
      },
      orderBy: {
        date: 'asc',
      },
      take: 15,
    });

    await this.redis.set(cacheKey, JSON.stringify(calendar), 'EX', 600);
    return calendar;
  }

  @Query(() => GlobalMacro)
  async getGlobalMacro() {
    const cacheKey = 'global:macro:data';
    const cachedMacro = await this.redis.get(cacheKey);
    if (cachedMacro) {
      const parsedMacro = JSON.parse(cachedMacro);
      return { ...parsedMacro, updatedAt: new Date(parsedMacro.updatedAt) };
    }
    const macro = await this.db.globalMacro.findUnique({
      where: {
        id: 'singleton',
      },
    });
    if (macro) {
      await this.redis.set(cacheKey, JSON.stringify(macro), 'EX', 600);
    }
    return macro;
  }


}
