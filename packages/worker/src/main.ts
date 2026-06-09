import { NestFactory } from '@nestjs/core';
import { AppModule } from "./app.module";
import { NewsService } from "./news/news.service";
import { MacroService } from "./news/macro.service";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  console.log('🚀 SmartLens Worker is alive!');

  const newsService = app.get(NewsService)
  await newsService.syncNews()

  const macroService = app.get(MacroService)
  await macroService.updateMacroData()

}
bootstrap()
