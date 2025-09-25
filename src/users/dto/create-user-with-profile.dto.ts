/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsEnum, MinLength, IsBoolean, IsOptional, IsString, IsNumber, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { Role } from '../entities/role.enum';

export class CreateUserWithProfileDto {
  // User fields
  @ApiProperty({
    description: 'User email address (must be unique)',
    example: 'john.doe@archers.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User password (minimum 6 characters)',
    example: 'securePassword123',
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

  @ApiProperty({
    description: 'Whether the user is active',
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  // Profile fields
  @ApiProperty({
    description: 'First name',
    example: 'John',
    required: false,
  })
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiProperty({
    description: 'Last name',
    example: 'Doe',
    required: false,
  })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiProperty({
    description: 'Name suffix',
    example: 'Jr.',
    required: false,
  })
  @IsOptional()
  @IsString()
  suffix?: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '1990-01-15',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  dob?: string;

  @ApiProperty({
    description: 'Gender',
    example: 'Male',
    required: false,
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiProperty({
    description: 'Phone number',
    example: '+1234567890',
    required: false,
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'Address',
    example: '123 Main St, Apt 4B',
    required: false,
  })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({
    description: 'City',
    example: 'New York',
    required: false,
  })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiProperty({
    description: 'Postal code',
    example: '10001',
    required: false,
  })
  @IsOptional()
  @IsString()
  postalCode?: string;

  @ApiProperty({
    description: 'School name',
    example: 'University of New York',
    required: false,
  })
  @IsOptional()
  @IsString()
  schoolName?: string;

  @ApiProperty({
    description: 'School address',
    example: '456 University Ave, New York, NY 10001',
    required: false,
  })
  @IsOptional()
  @IsString()
  schoolAddress?: string;

  @ApiProperty({
    description: 'School head/principal name',
    example: 'Dr. Jane Smith',
    required: false,
  })
  @IsOptional()
  @IsString()
  schoolHead?: string;

  @ApiProperty({
    description: 'Height in centimeters',
    example: 175,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  heightCm?: number;

  @ApiProperty({
    description: 'Weight in kilograms',
    example: 70.5,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  weightKg?: number;

  @ApiProperty({
    description: 'Blood type',
    example: 'O+',
    required: false,
  })
  @IsOptional()
  @IsString()
  bloodType?: string;

  @ApiProperty({
    description: 'Emergency contact name',
    example: 'Jane Doe',
    required: false,
  })
  @IsOptional()
  @IsString()
  emergencyContact?: string;

  @ApiProperty({
    description: 'Emergency contact address',
    example: '789 Contact St, New York, NY 10002',
    required: false,
  })
  @IsOptional()
  @IsString()
  contactAddress?: string;

  @ApiProperty({
    description: 'Emergency contact phone',
    example: '+1987654321',
    required: false,
  })
  @IsOptional()
  @IsString()
  contactPhone?: string;

  @ApiProperty({
    description: 'Emergency contact email',
    example: 'emergency@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @ApiProperty({
    description: 'Emergency contact relation',
    example: 'Mother',
    required: false,
  })
  @IsOptional()
  @IsString()
  contactRelation?: string;

  @ApiProperty({
    description: 'Date joined the club',
    example: '2023-01-15',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  dateJoined?: string;
}