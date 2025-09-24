/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsEnum, MinLength } from 'class-validator';
import { Role } from '../../users/entities/role.enum';

export class RegisterDto {
  @ApiProperty({
    description: 'User email address (must be unique)',
    example: 'newuser@example.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User password (minimum 6 characters)',
    example: 'password123',
    minLength: 6,
  })
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: 'User role in the system',
    enum: Role,
    example: Role.ARCHER,
  })
  @IsNotEmpty()
  @IsEnum(Role)
  role: Role;
}