import { IsNotEmpty, IsString, IsOptional, IsEmail, IsNumber, IsInt } from 'class-validator';
import { ObjectType, Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateProfileDto {
  @Field(() => Int)
  @IsInt()
  @IsNotEmpty()
  userId: number;

  @Field()
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  bio?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  avatar?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  phone?: string;

  @Field({ nullable: true })
  @IsEmail()
  @IsOptional()
  email?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  dateOfBirth?: string;
}

@InputType()
export class UpdateProfileDto {
  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  firstName?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  lastName?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  bio?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  avatar?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  phone?: string;

  @Field({ nullable: true })
  @IsEmail()
  @IsOptional()
  email?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  dateOfBirth?: string;
}

@ObjectType()
export class ProfileResponseDto {
  @Field()
  id: string;

  @Field(() => Int)
  userId: number;

  @Field()
  firstName: string;

  @Field()
  lastName: string;

  @Field({ nullable: true })
  bio: string | null;

  @Field({ nullable: true })
  avatar: string | null;

  @Field({ nullable: true })
  phone: string | null;

  @Field({ nullable: true })
  email: string | null;

  @Field({ nullable: true })
  dateOfBirth: Date | null;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

