import { Module } from "@nestjs/common";
import { AiService } from "./ai.service";
import { NewsService } from "./news.service";
import { AiResolver } from "./ai.resolver";
import { CryptoModule } from "../crypto/crypto.module";
import { NewsSourceResolver } from "./newsSource.resolver";

@Module({
  imports: [CryptoModule],
  providers: [AiService, NewsService, AiResolver, NewsSourceResolver],
  exports: [AiService],
})

export class AiModule {}
