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
  constructor(private db: DBService, private jwtService: JwtService) {}

  async register(input: AuthInput) {
    const isExist = await this.db.user.findUnique({
      where: { email: input.email },
    });
    if (isExist) throw new ConflictException('Email already exists')
    const hashedPassword = await argon2.hash(input.password);
    const user = await this.db.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
      },
    });
    return this.generateAccessToken(user)
  }

  async login(input: AuthInput) {
    const user = await this.db.user.findUnique({
      where: { email: input.email },
    });
    if (!user) throw new UnauthorizedException('Email or password is incorrect');
    const isPasswordMatch = await argon2.verify(user.password, input.password);
    if (!isPasswordMatch) throw new UnauthorizedException('Email or password is incorrect');
    return this.generateAccessToken(user)
  }

  private generateAccessToken(user: {
    id: string;
    email: string;
  }) {
    return {
      user: {
        id: user.id,
        email: user.email,
      },
      accessToken: this.jwtService.sign({ sub: user.id }),
    }
  }

  async validateUser(userId: string) {
    return await this.db.user.findUnique({
      where: { id: userId },
    });
  }
}
