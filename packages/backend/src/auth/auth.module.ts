import { Module } from '@nestjs/common';
import { DbModule } from '../db/db.module';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { AuthResolver } from './auth.resolver';
import { JwtStrategy } from './jwt.strategy';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [
    DbModule,
    PassportModule,
    JwtModule.register({
      secret: (() => {
        const mySecret = process.env.JWT_SECRET || '';
        if (!mySecret) throw new Error('JWT_SECRET environment variable is missing');
        return mySecret;
      })(),
      signOptions: { expiresIn: '7d' },
    }),
  ],
  providers: [AuthService, AuthResolver, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
