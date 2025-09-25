/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';
import { Profile } from '../entities/profile.entity';

export class ProfileResponseDto {
  @ApiProperty({
    description: 'Profile unique identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Associated user ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  userId: string;

  @ApiProperty({
    description: 'First name',
    example: 'John',
    required: false,
  })
  firstName?: string;

  @ApiProperty({
    description: 'Last name',
    example: 'Doe',
    required: false,
  })
  lastName?: string;

  @ApiProperty({
    description: 'Name suffix',
    example: 'Jr.',
    required: false,
  })
  suffix?: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '1990-01-15',
    required: false,
  })
  dob?: Date;

  @ApiProperty({
    description: 'Gender',
    example: 'Male',
    required: false,
  })
  gender?: string;

  @ApiProperty({
    description: 'Phone number',
    example: '+1234567890',
    required: false,
  })
  phone?: string;

  @ApiProperty({
    description: 'Address',
    example: '123 Main St, Apt 4B',
    required: false,
  })
  address?: string;

  @ApiProperty({
    description: 'City',
    example: 'New York',
    required: false,
  })
  city?: string;

  @ApiProperty({
    description: 'Postal code',
    example: '10001',
    required: false,
  })
  postalCode?: string;

  @ApiProperty({
    description: 'School name',
    example: 'University of New York',
    required: false,
  })
  schoolName?: string;

  @ApiProperty({
    description: 'School address',
    example: '456 University Ave, New York, NY 10001',
    required: false,
  })
  schoolAddress?: string;

  @ApiProperty({
    description: 'School head/principal name',
    example: 'Dr. Jane Smith',
    required: false,
  })
  schoolHead?: string;

  @ApiProperty({
    description: 'Height in centimeters',
    example: 175,
    required: false,
  })
  heightCm?: number;

  @ApiProperty({
    description: 'Weight in kilograms',
    example: 70.5,
    required: false,
  })
  weightKg?: number;

  @ApiProperty({
    description: 'Blood type',
    example: 'O+',
    required: false,
  })
  bloodType?: string;

  @ApiProperty({
    description: 'Emergency contact name',
    example: 'Jane Doe',
    required: false,
  })
  emergencyContact?: string;

  @ApiProperty({
    description: 'Emergency contact address',
    example: '789 Contact St, New York, NY 10002',
    required: false,
  })
  contactAddress?: string;

  @ApiProperty({
    description: 'Emergency contact phone',
    example: '+1987654321',
    required: false,
  })
  contactPhone?: string;

  @ApiProperty({
    description: 'Emergency contact email',
    example: 'emergency@example.com',
    required: false,
  })
  contactEmail?: string;

  @ApiProperty({
    description: 'Emergency contact relation',
    example: 'Mother',
    required: false,
  })
  contactRelation?: string;

  @ApiProperty({
    description: 'Date joined the club',
    example: '2023-01-15',
    required: false,
  })
  dateJoined?: Date;

  @ApiProperty({
    description: 'Assigned coach user ID (for archers)',
    example: '550e8400-e29b-41d4-a716-446655440001',
    required: false,
  })
  coachId?: string;

  @ApiProperty({
    description: 'Date when coach was assigned',
    example: '2023-09-25T10:00:00Z',
    required: false,
  })
  coachAssignedDate?: Date;

  @ApiProperty({
    description: 'Date when coach assignment was removed',
    example: '2023-09-25T10:00:00Z',
    required: false,
  })
  coachRemovedDate?: Date;

  @ApiProperty({
    description: 'Profile creation timestamp',
    example: '2023-09-25T10:00:00Z',
  })
  dateCreated: Date;

  @ApiProperty({
    description: 'Profile last update timestamp',
    example: '2023-09-25T15:30:00Z',
  })
  dateUpdated: Date;

  @ApiProperty({
    description: 'Associated user information',
    required: false,
  })
  user?: {
    id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
  };

  constructor(profile: Profile) {
    this.id = profile.id;
    this.userId = profile.userId;
    this.firstName = profile.firstName;
    this.lastName = profile.lastName;
    this.suffix = profile.suffix;
    this.dob = profile.dob;
    this.gender = profile.gender;
    this.phone = profile.phone;
    this.address = profile.address;
    this.city = profile.city;
    this.postalCode = profile.postalCode;
    this.schoolName = profile.schoolName;
    this.schoolAddress = profile.schoolAddress;
    this.schoolHead = profile.schoolHead;
    this.heightCm = profile.heightCm;
    this.weightKg = profile.weightKg;
    this.bloodType = profile.bloodType;
    this.emergencyContact = profile.emergencyContact;
    this.contactAddress = profile.contactAddress;
    this.contactPhone = profile.contactPhone;
    this.contactEmail = profile.contactEmail;
    this.contactRelation = profile.contactRelation;
    this.dateJoined = profile.dateJoined;
    this.coachId = profile.coachId;
    this.coachAssignedDate = profile.coachAssignedDate;
    this.coachRemovedDate = profile.coachRemovedDate;
    this.dateCreated = profile.dateCreated;
    this.dateUpdated = profile.dateUpdated;
    
    // Include user information if available
    if (profile.user) {
      this.user = {
        id: profile.user.id,
        email: profile.user.email,
        role: profile.user.role,
        firstName: profile.firstName, // Use profile's firstName
        lastName: profile.lastName,   // Use profile's lastName
      };
    }
  }
}