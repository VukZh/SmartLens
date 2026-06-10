import { Module } from "@nestjs/common";
import { NewsService } from "./news.service";
import { RssService } from "./rss.service";
import { DBService } from "../db/db.service";
import { GeminiService } from "../ai/gemini.service";
import { MacroService } from "./macro.service";
import { ScheduleModule } from "@nestjs/schedule";
import { HttpModule } from "@nestjs/axios";
import { CryptoService } from "../crypto/crypto.service";

@Module({
  imports: [
    HttpModule,
    ScheduleModule.forRoot()
  ],
  providers: [NewsService, RssService, DBService, GeminiService, MacroService, CryptoService],
  exports: [NewsService, MacroService, CryptoService]
})

export class NewsModule{}
