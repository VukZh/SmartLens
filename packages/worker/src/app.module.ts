import { Module } from '@nestjs/common';
import { DBService } from "./db/db.service";

@Module({
  imports: [],
  providers: [DBService],
})
export class AppModule {}

