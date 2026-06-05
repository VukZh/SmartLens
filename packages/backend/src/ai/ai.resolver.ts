import { Args, Query, Resolver } from '@nestjs/graphql';
import { AiService } from "./ai.service";

@Resolver()
export class AiResolver {
  constructor(private ai: AiService) {}

  @Query(() => String)
  async askAI(@Args("question") question: string) {
    console.log(`🤖 AI Question: ${question}`);
    return await this.ai.analyzeQuery(question);
  }

}
