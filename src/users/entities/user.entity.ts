/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from './role.enum';

@Entity('users')
export class User {
  @ApiProperty({
    description: 'Unique user identifier (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'User email address (unique)',
    example: 'user@archers.com',
  })
  @Column({ unique: true })
  email: string;

  @ApiProperty({
    description: 'User password (hashed)',
    example: '$2b$10$...',
  })
  @Column()
  password: string;

  @ApiProperty({
    description: 'User role in the system',
    enum: Role,
    example: Role.ARCHER,
  })
  @Column({
    type: 'enum',
    enum: Role,
    default: Role.ARCHER
  })
  role: Role;

  @ApiProperty({
    description: 'Whether the user is active',
    example: true,
  })
  @Column({ default: true })
  isActive: boolean;

  @ApiProperty({
    description: 'User creation timestamp',
    example: '2025-09-24T10:30:00.000Z',
  })
  @CreateDateColumn()
  created_at: Date;

  @ApiProperty({
    description: 'User last update timestamp',
    example: '2025-09-24T10:30:00.000Z',
  })
  @UpdateDateColumn()
  updated_at: Date;

  @ApiProperty({
    description: 'User profile information',
    required: false,
  })
  @OneToOne('Profile', 'user')
  profile?: any;
}