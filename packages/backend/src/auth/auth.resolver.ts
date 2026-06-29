import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthResponse, UserType } from './dto/auth.response';
import { AuthInput } from './dto/auth.input';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from './gql-auth.guard';
import { CurrentUser } from './current-user.decorator';
import { User } from '@smartlens/shared';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse, { name: 'login' })
  async login(@Args('input') input: AuthInput) {
    return this.authService.login(input);
  }

  @Mutation(() => AuthResponse, { name: 'register' })
  async register(@Args('input') input: AuthInput) {
    return this.authService.register(input);
  }

  @Query(() => UserType, { name: 'me' })
  @UseGuards(GqlAuthGuard)
  async me(@CurrentUser() user: User) {
    return user
  }

  @Mutation(() => AuthResponse, { name: 'refreshTokens' })
  async refreshTokens(@Args('userId') userId: string, @Args('refreshToken') refreshToken: string) {
    return this.authService.refreshTokens(userId, refreshToken);
  }

  @Mutation(() => Boolean, { name: 'logout' })
  @UseGuards(GqlAuthGuard)
  async logout(@CurrentUser() user: User) {
    return this.authService.logout(user.id);
  }

  @Mutation(() => Boolean, { name: 'setTelegramChatId' })
  @UseGuards(GqlAuthGuard)
  async setTelegramChatId(
    @CurrentUser() user: User,
    @Args('chatId', { type: () => String, nullable: true }) chatId: string,
  ) {
    return this.authService.setTelegramChatId(user.id, chatId);
  }

}
