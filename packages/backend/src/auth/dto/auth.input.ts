import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, MinLength } from 'class-validator';

@InputType()
export class AuthInput {
  @Field()
  @IsEmail({}, { message: 'Email is not valid' })
  email!: string;

  @Field()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password!: string;
}
