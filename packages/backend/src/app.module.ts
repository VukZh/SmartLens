import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbModule } from './db/db.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'node:path';
import { CoinResolver } from './coin/coin.resolver';
import { CryptoModule } from './crypto/crypto.module';
import { AuthModule } from './auth/auth.module';
import { AiModule } from './ai/ai.module';
import { FavoriteResolver } from "./coin/favorite.resolver";
import { RedisModule } from "./redis/redis.module";
import { MacroModule } from "./macro/macro.module";
import { OhlcvtModule } from "./ohlcvt/ohlcvt.module";
import { AlertResolver } from "./alert/alert.resolver";

@Module({
  imports: [
    DbModule,
    CryptoModule,
    AiModule,
    AuthModule,
    RedisModule,
    MacroModule,
    OhlcvtModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join('src/schema.gql'),
      sortSchema: true,
      playground: true,
      subscriptions: {
        'graphql-ws': true,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService, CoinResolver, FavoriteResolver, AlertResolver],
})
export class AppModule {}
