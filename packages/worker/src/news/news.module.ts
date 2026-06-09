import { Module } from "@nestjs/common";
import { NewsService } from "./news.service";
import { RssService } from "./rss.service";
import { DBService } from "../db/db.service";
import { GeminiService } from "../ai/gemini.service";
import { MacroService } from "./macro.service";

@Module({
  providers: [NewsService, RssService, DBService, GeminiService, MacroService],
  exports: [NewsService, MacroService]
})

export class NewsModule{}
