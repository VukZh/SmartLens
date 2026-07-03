import { Args, Query, Resolver } from '@nestjs/graphql';
import { AiService } from "./ai.service";
import { GqlAuthGuard } from "../auth/gql-auth.guard";
import { UseGuards } from "@nestjs/common";
import { CurrentUser } from "../auth/current-user.decorator";

@Resolver()
export class AiResolver {
  constructor(private ai: AiService) {}

  @Query(() => String)
  @UseGuards(GqlAuthGuard)
  async askAI(@Args("question") question: string, @Args("coinId") coinId: string, @CurrentUser() user: any) {
    console.log(`🤖 AI Question: ${question}`);
    return await this.ai.analyzeQuery(question, user.id, coinId);
  }

}
