import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DBService } from '../db/db.service';
import { AuthInput } from './dto/auth.input';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private db: DBService,
    private jwtService: JwtService,
  ) {}

  async register(input: AuthInput) {
    const isExist = await this.db.user.findUnique({
      where: { email: input.email },
    });
    if (isExist) throw new ConflictException('Email already exists');
    const hashedPassword = await argon2.hash(input.password);
    const user = await this.db.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
      },
    });
    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);
    return tokens;
  }

  async login(input: AuthInput) {
    const user = await this.db.user.findUnique({
      where: { email: input.email },
    });
    if (!user)
      throw new UnauthorizedException('Email or password is incorrect');
    const isPasswordMatch = await argon2.verify(user.password, input.password);
    if (!isPasswordMatch)
      throw new UnauthorizedException('Email or password is incorrect');
    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);
    return tokens;
  }

  private async getTokens(userId: string, email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync({ sub: userId }, { expiresIn: '60m' }),
      this.jwtService.signAsync({ sub: email }, { expiresIn: '7d' }),
    ]);
    return {
      user: {
        id: userId,
        email,
      },
      accessToken,
      refreshToken,
    };
  }

  async updateRefreshTokenHash(userId: string, refreshToken: string) {
    const hashedRefreshToken = await argon2.hash(refreshToken);
    await this.db.user.update({
      where: { id: userId },
      data: { refreshTokenHash: hashedRefreshToken },
    });
  }

  async refreshTokens(userId: string, refreshToken: string) {

    try {
      await this.jwtService.verifyAsync(refreshToken);
    } catch (error) {
      throw new UnauthorizedException('Refresh token is expired');
    }

    const user = await this.db.user.findUnique({
      where: { id: userId },
    });
    if (!user || !user.refreshTokenHash) throw new UnauthorizedException('Access denied');
    const isRefreshTokenMatch = await argon2.verify(
      user.refreshTokenHash,
      refreshToken,
    );
    if (!isRefreshTokenMatch)
      throw new UnauthorizedException('Access denied');
    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);
    return tokens;
  }

  async validateUser(userId: string) {
    const user = await this.db.user.findUnique({
      where: { id: userId },
    });
    if (!user) return null;
    return {
      id: user.id,
      email: user.email,
      telegramChatId: user.telegramChatId,
    }
  }

  async logout(userId: string) {
    await this.db.user.update({
      where: { id: userId },
      data: { refreshTokenHash: null },
    });
  }

  async setTelegramChatId(userId: string, chatId: string) {
    await this.db.user.update({
      where: { id: userId },
      data: { telegramChatId: chatId || null },
    });
    return true;
  }
}
