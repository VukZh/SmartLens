import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbModule } from './db/db.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'node:path';
import { CoinResolver, MarketDataResolver } from './coin/coin.resolver';
import { CryptoModule } from './crypto/crypto.module';
import { AuthModule } from './auth/auth.module';
import { AiModule } from './ai/ai.module';
import { FavoriteResolver } from "./coin/favorite.resolver";
import { RedisModule } from "./redis/redis.module";

@Module({
  imports: [
    DbModule,
    CryptoModule,
    AiModule,
    AuthModule,
    RedisModule,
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
  providers: [AppService, CoinResolver, MarketDataResolver, FavoriteResolver],
})
export class AppModule {}
