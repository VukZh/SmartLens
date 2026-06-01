import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbModule } from "./db/db.module";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { join } from "node:path";
import { CoinResolver, MarketDataResolver } from './coin/coin.resolver';
import { CryptoModule } from "./crypto/crypto.module";
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [DbModule, CryptoModule,
    AuthModule,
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
  providers: [AppService, CoinResolver, MarketDataResolver],
})
export class AppModule {
}
