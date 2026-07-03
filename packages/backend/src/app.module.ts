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
import { FavoriteResolver } from './coin/favorite.resolver';
import { RedisModule } from './redis/redis.module';
import { MacroModule } from './macro/macro.module';
import { OhlcvtModule } from './ohlcvt/ohlcvt.module';
import { AlertResolver } from './alert/alert.resolver';
import AlertBridgeService from './alert/alert-bridge.service';
import { AlertSubscriptionResolver } from './alert/alert-subscription.resolver';
import { PubSub } from "graphql-subscriptions";
import * as jwt from 'jsonwebtoken';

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
        'graphql-ws': {
          onConnect: (context: any) => {
            const params = context.connectionParams ?? {};
            const raw = params.Authorization || params.authorization || '';
            const token = raw.replace('Bearer ', '');
            if (!token) throw new Error('Unauthorized: No token provided');
            try {
              const payload: any = jwt.verify(token, process.env.JWT_SECRET!);
              context.extra.user = {
                id: payload.sub,
              }
            } catch (error) {
              throw new Error('Unauthorized: Invalid token');
            }

          },
        },
      },
      context: (ctx: any) => ctx
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    CoinResolver,
    FavoriteResolver,
    AlertResolver,
    AlertBridgeService,
    AlertSubscriptionResolver,
    {
      provide: 'PUB_SUB',
      useValue: new PubSub(),
    }
  ],
})
export class AppModule {}
