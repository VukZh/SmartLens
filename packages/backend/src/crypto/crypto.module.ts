import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { CryptoService } from "./crypto.service";
import { GeminiService } from "./gemini.service";

@Module({
    imports: [HttpModule],
    providers: [CryptoService, GeminiService],
    exports: [CryptoService, GeminiService],
  }
)
export class CryptoModule {}
