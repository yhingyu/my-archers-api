/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID } from 'class-validator';

export class AssignCoachDto {
  @ApiProperty({
    description: 'Coach user ID to assign',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @IsString()
  @IsUUID()
  coachId: string;

  @ApiProperty({
    description: 'Archer profile ID to assign coach to',
    example: '550e8400-e29b-41d4-a716-446655440002',
  })
  @IsString()
  @IsUUID()
  profileId: string;
}

export class RemoveCoachDto {
  @ApiProperty({
    description: 'Archer profile ID to remove coach from',
    example: '550e8400-e29b-41d4-a716-446655440002',
  })
  @IsString()
  @IsUUID()
  profileId: string;
}

export class CoachAssignArcherDto {
  @ApiProperty({
    description: 'Archer profile ID to assign to current coach',
    example: '550e8400-e29b-41d4-a716-446655440002',
  })
  @IsString()
  @IsUUID()
  profileId: string;
}