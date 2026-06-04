import { Module } from "@nestjs/common";
import { NewsService } from "./news.service";
import { RssService } from "./rss.service";
import { DBService } from "../db/db.service";
import { GeminiService } from "../ai/gemini.service";

@Module({
  providers: [NewsService, RssService, DBService, GeminiService],
  exports: [NewsService]
})

export class NewsModule{}
