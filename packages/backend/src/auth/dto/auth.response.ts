import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UserType {
  @Field()
  id!: string

  @Field()
  email!: string

  @Field(() => String, {nullable: true})
  telegramChatId!: string
}

@ObjectType()
export class AuthResponse {
  @Field(() => UserType)
  user!: UserType

  @Field()
  accessToken!: string

  @Field()
  refreshToken!: string

  @Field(() => String, {nullable: true})
  telegramChatId!: string
}
