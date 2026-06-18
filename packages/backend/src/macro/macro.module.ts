import { Module } from "@nestjs/common";
import { MacroResolver } from "./macro.resolver";

@Module({
  providers: [MacroResolver],
  exports: [MacroResolver],
})

export class MacroModule {}
