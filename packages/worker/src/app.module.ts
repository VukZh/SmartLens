import { Module } from '@nestjs/common';
import { DBService } from "./db/db.service";
import { NewsModule } from "./news/news.module";

@Module({
  imports: [NewsModule],
  providers: [DBService],
})
export class AppModule {}

