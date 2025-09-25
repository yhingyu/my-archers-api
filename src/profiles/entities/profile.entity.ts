/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users/entities/user.entity';

@Entity('profiles')
export class Profile {
  @ApiProperty({
    description: 'Profile unique identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Associated user ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @Column({ name: 'user_id', unique: true })
  userId: string;

  @ApiProperty({
    description: 'First name',
    example: 'John',
    required: false,
  })
  @Column({ name: 'first_name', nullable: true })
  firstName?: string;

  @ApiProperty({
    description: 'Last name',
    example: 'Doe',
    required: false,
  })
  @Column({ name: 'last_name', nullable: true })
  lastName?: string;

  @ApiProperty({
    description: 'Name suffix',
    example: 'Jr.',
    required: false,
  })
  @Column({ nullable: true })
  suffix?: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '1990-01-15',
    required: false,
  })
  @Column({ type: 'date', nullable: true })
  dob?: Date;

  @ApiProperty({
    description: 'Gender',
    example: 'Male',
    required: false,
  })
  @Column({ nullable: true })
  gender?: string;

  @ApiProperty({
    description: 'Phone number',
    example: '+1234567890',
    required: false,
  })
  @Column({ nullable: true })
  phone?: string;

  @ApiProperty({
    description: 'Address',
    example: '123 Main St, Apt 4B',
    required: false,
  })
  @Column({ type: 'text', nullable: true })
  address?: string;

  @ApiProperty({
    description: 'City',
    example: 'New York',
    required: false,
  })
  @Column({ nullable: true })
  city?: string;

  @ApiProperty({
    description: 'Postal code',
    example: '10001',
    required: false,
  })
  @Column({ name: 'postal_code', nullable: true })
  postalCode?: string;

  @ApiProperty({
    description: 'School name',
    example: 'University of New York',
    required: false,
  })
  @Column({ name: 'school_name', nullable: true })
  schoolName?: string;

  @ApiProperty({
    description: 'School address',
    example: '456 University Ave, New York, NY 10001',
    required: false,
  })
  @Column({ name: 'school_address', type: 'text', nullable: true })
  schoolAddress?: string;

  @ApiProperty({
    description: 'School head/principal name',
    example: 'Dr. Jane Smith',
    required: false,
  })
  @Column({ name: 'school_head', nullable: true })
  schoolHead?: string;

  @ApiProperty({
    description: 'Height in centimeters',
    example: 175,
    required: false,
  })
  @Column({ name: 'height_cm', type: 'int', nullable: true })
  heightCm?: number;

  @ApiProperty({
    description: 'Weight in kilograms',
    example: 70.5,
    required: false,
  })
  @Column({ name: 'weight_kg', type: 'decimal', precision: 5, scale: 2, nullable: true })
  weightKg?: number;

  @ApiProperty({
    description: 'Blood type',
    example: 'O+',
    required: false,
  })
  @Column({ name: 'blood_type', length: 10, nullable: true })
  bloodType?: string;

  @ApiProperty({
    description: 'Emergency contact name',
    example: 'Jane Doe',
    required: false,
  })
  @Column({ name: 'emergency_contact', nullable: true })
  emergencyContact?: string;

  @ApiProperty({
    description: 'Emergency contact address',
    example: '789 Contact St, New York, NY 10002',
    required: false,
  })
  @Column({ name: 'contact_address', type: 'text', nullable: true })
  contactAddress?: string;

  @ApiProperty({
    description: 'Emergency contact phone',
    example: '+1987654321',
    required: false,
  })
  @Column({ name: 'contact_phone', nullable: true })
  contactPhone?: string;

  @ApiProperty({
    description: 'Emergency contact email',
    example: 'emergency@example.com',
    required: false,
  })
  @Column({ name: 'contact_email', nullable: true })
  contactEmail?: string;

  @ApiProperty({
    description: 'Emergency contact relation',
    example: 'Mother',
    required: false,
  })
  @Column({ name: 'contact_relation', nullable: true })
  contactRelation?: string;

  @ApiProperty({
    description: 'Date joined the club',
    example: '2023-01-15',
    required: false,
  })
  @Column({ name: 'date_joined', type: 'date', nullable: true })
  dateJoined?: Date;

  @ApiProperty({
    description: 'Assigned coach user ID (for archers)',
    example: '550e8400-e29b-41d4-a716-446655440001',
    required: false,
  })
  @Column({ name: 'coach_id', nullable: true })
  coachId?: string;

  @ApiProperty({
    description: 'Date when coach was assigned',
    example: '2023-09-25T10:00:00Z',
    required: false,
  })
  @Column({ name: 'coach_assigned_date', type: 'timestamptz', nullable: true })
  coachAssignedDate?: Date;

  @ApiProperty({
    description: 'Date when coach assignment was removed',
    example: '2023-09-25T10:00:00Z',
    required: false,
  })
  @Column({ name: 'coach_removed_date', type: 'timestamptz', nullable: true })
  coachRemovedDate?: Date;

  @ApiProperty({
    description: 'Profile creation timestamp',
    example: '2023-09-25T10:00:00Z',
  })
  @Column({ name: 'date_created', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dateCreated: Date;

  @ApiProperty({
    description: 'Profile last update timestamp',
    example: '2023-09-25T15:30:00Z',
  })
  @Column({ name: 'date_updated', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dateUpdated: Date;

  @ApiProperty({
    description: 'Associated user object',
    type: () => User,
  })
  @OneToOne(() => User, (user) => user.profile)
  @JoinColumn({ name: 'user_id' })
  user: User;
}