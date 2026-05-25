import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { CryptoService } from "./crypto.service";

@Module({
    imports: [HttpModule],
    providers: [CryptoService],
    exports: [CryptoService],
  }
)
export class CryptoModule {}
