/* eslint-disable prettier/prettier */
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { UserService } from '../../users/services/user.service';
import { ProfileService } from '../../profiles/services/profile.service';
import { Role } from '../../users/entities/role.enum';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly userService: UserService,
    private readonly profileService: ProfileService,
  ) {}

  async onModuleInit() {
    await this.seedDefaultAdmin();
    await this.seedCoaches();
    await this.seedArchers();
    await this.seedProfiles();
  }

  private async seedDefaultAdmin() {
    try {
      // Check if admin user already exists
      const adminEmail = 'admin@archeryclub.com';
      const existingAdmin = await this.userService.findByEmailForAuth(adminEmail);

      if (existingAdmin) {
        this.logger.log('Default admin user already exists. Skipping seed.');
        return;
      }

      // Create default admin user
      const adminData = {
        email: adminEmail,
        password: 'admin123',
        role: Role.ADMIN,
      };

      const adminUser = await this.userService.create(adminData);
      this.logger.log(`Default admin user created with email: ${adminUser.email}`);

    } catch (error) {
      this.logger.error('Failed to seed default admin user:', error);
    }
  }

  private async seedCoaches() {
    try {
      const coaches = [
        {
          email: 'coach1@archeryclub.com',
          password: 'coach123',
          role: Role.COACH,
        },
        {
          email: 'coach2@archeryclub.com',
          password: 'coach123',
          role: Role.COACH,
        },
        {
          email: 'coach3@archeryclub.com',
          password: 'coach123',
          role: Role.COACH,
        },
      ];

      for (const coachData of coaches) {
        const existingCoach = await this.userService.findByEmailForAuth(coachData.email);
        if (!existingCoach) {
          const coach = await this.userService.create(coachData);
          this.logger.log(`Coach user created with email: ${coach.email}`);
        } else {
          this.logger.log(`Coach user already exists: ${coachData.email}`);
        }
      }
    } catch (error) {
      this.logger.error('Failed to seed coach users:', error);
    }
  }

  private async seedArchers() {
    try {
      const archers = [
        {
          email: 'archer1@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer2@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer3@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer4@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer5@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer6@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer7@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer8@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer9@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
        {
          email: 'archer10@archeryclub.com',
          password: 'archer123',
          role: Role.ARCHER,
        },
      ];

      for (const archerData of archers) {
        const existingArcher = await this.userService.findByEmailForAuth(archerData.email);
        if (!existingArcher) {
          const archer = await this.userService.create(archerData);
          this.logger.log(`Archer user created with email: ${archer.email}`);
        } else {
          this.logger.log(`Archer user already exists: ${archerData.email}`);
        }
      }
    } catch (error) {
      this.logger.error('Failed to seed archer users:', error);
    }
  }

  private async seedProfiles() {
    try {
      const profilesData = [
        // Admin profile
        {
          email: 'admin@archeryclub.com',
          profile: {
            firstName: 'Admin',
            lastName: 'Administrator',
            dob: '1985-03-15',
            gender: 'Male',
            phone: '+1-555-0100',
            address: '123 Admin Street, Suite 100',
            city: 'New York',
            postalCode: '10001',
            heightCm: 180,
            weightKg: 75.0,
            bloodType: 'O+',
            emergencyContact: 'Jane Administrator',
            contactAddress: '456 Emergency Ave, New York, NY 10002',
            contactPhone: '+1-555-0101',
            contactEmail: 'jane.admin@emergency.com',
            contactRelation: 'Spouse',
            dateJoined: '2020-01-01',
          },
        },
        // Coach profiles
        {
          email: 'coach1@archeryclub.com',
          profile: {
            firstName: 'Michael',
            lastName: 'Johnson',
            dob: '1988-07-22',
            gender: 'Male',
            phone: '+1-555-0201',
            address: '789 Coach Lane',
            city: 'Brooklyn',
            postalCode: '11201',
            schoolName: 'Brooklyn Sports Academy',
            schoolAddress: '321 Sports Blvd, Brooklyn, NY 11201',
            schoolHead: 'Dr. Sarah Wilson',
            heightCm: 185,
            weightKg: 82.5,
            bloodType: 'A+',
            emergencyContact: 'Lisa Johnson',
            contactAddress: '789 Coach Lane, Brooklyn, NY 11201',
            contactPhone: '+1-555-0202',
            contactEmail: 'lisa.johnson@email.com',
            contactRelation: 'Wife',
            dateJoined: '2021-03-15',
          },
        },
        {
          email: 'coach2@archeryclub.com',
          profile: {
            firstName: 'Sarah',
            lastName: 'Williams',
            dob: '1990-11-08',
            gender: 'Female',
            phone: '+1-555-0301',
            address: '456 Training Road',
            city: 'Queens',
            postalCode: '11101',
            schoolName: 'Queens Athletic Center',
            schoolAddress: '654 Athletic Way, Queens, NY 11101',
            schoolHead: 'Mr. David Chen',
            heightCm: 168,
            weightKg: 62.0,
            bloodType: 'B+',
            emergencyContact: 'Robert Williams',
            contactAddress: '456 Training Road, Queens, NY 11101',
            contactPhone: '+1-555-0302',
            contactEmail: 'robert.williams@email.com',
            contactRelation: 'Father',
            dateJoined: '2021-08-10',
          },
        },
        {
          email: 'coach3@archeryclub.com',
          profile: {
            firstName: 'David',
            lastName: 'Brown',
            suffix: 'Jr.',
            dob: '1987-04-30',
            gender: 'Male',
            phone: '+1-555-0401',
            address: '987 Mentor Street',
            city: 'Manhattan',
            postalCode: '10003',
            schoolName: 'Manhattan Elite Sports',
            schoolAddress: '147 Elite Ave, Manhattan, NY 10003',
            schoolHead: 'Ms. Jennifer Lee',
            heightCm: 178,
            weightKg: 76.8,
            bloodType: 'AB+',
            emergencyContact: 'Maria Brown',
            contactAddress: '987 Mentor Street, Manhattan, NY 10003',
            contactPhone: '+1-555-0402',
            contactEmail: 'maria.brown@email.com',
            contactRelation: 'Mother',
            dateJoined: '2020-11-20',
          },
        },
        // Archer profiles
        {
          email: 'archer1@archeryclub.com',
          profile: {
            firstName: 'Emma',
            lastName: 'Davis',
            dob: '2002-01-15',
            gender: 'Female',
            phone: '+1-555-1001',
            address: '123 Student Way',
            city: 'Bronx',
            postalCode: '10451',
            schoolName: 'Bronx High School',
            schoolAddress: '555 Education Blvd, Bronx, NY 10451',
            schoolHead: 'Principal John Smith',
            heightCm: 165,
            weightKg: 55.2,
            bloodType: 'O-',
            emergencyContact: 'Mary Davis',
            contactAddress: '123 Student Way, Bronx, NY 10451',
            contactPhone: '+1-555-1002',
            contactEmail: 'mary.davis@email.com',
            contactRelation: 'Mother',
            dateJoined: '2023-01-15',
          },
        },
        {
          email: 'archer2@archeryclub.com',
          profile: {
            firstName: 'James',
            lastName: 'Wilson',
            dob: '2001-08-22',
            gender: 'Male',
            phone: '+1-555-1101',
            address: '456 Archer Avenue',
            city: 'Staten Island',
            postalCode: '10301',
            schoolName: 'Staten Island Academy',
            schoolAddress: '789 Academy Road, Staten Island, NY 10301',
            schoolHead: 'Dr. Patricia Moore',
            heightCm: 175,
            weightKg: 68.5,
            bloodType: 'A-',
            emergencyContact: 'Thomas Wilson',
            contactAddress: '456 Archer Avenue, Staten Island, NY 10301',
            contactPhone: '+1-555-1102',
            contactEmail: 'thomas.wilson@email.com',
            contactRelation: 'Father',
            dateJoined: '2023-02-20',
          },
        },
        {
          email: 'archer3@archeryclub.com',
          profile: {
            firstName: 'Olivia',
            lastName: 'Taylor',
            dob: '2003-05-10',
            gender: 'Female',
            phone: '+1-555-1201',
            address: '789 Target Street',
            city: 'Brooklyn',
            postalCode: '11215',
            schoolName: 'Park Slope High School',
            schoolAddress: '321 Park Ave, Brooklyn, NY 11215',
            schoolHead: 'Ms. Angela Rodriguez',
            heightCm: 160,
            weightKg: 52.0,
            bloodType: 'B-',
            emergencyContact: 'Susan Taylor',
            contactAddress: '789 Target Street, Brooklyn, NY 11215',
            contactPhone: '+1-555-1202',
            contactEmail: 'susan.taylor@email.com',
            contactRelation: 'Mother',
            dateJoined: '2023-03-05',
          },
        },
        {
          email: 'archer4@archeryclub.com',
          profile: {
            firstName: 'William',
            lastName: 'Anderson',
            suffix: 'III',
            dob: '2000-12-03',
            gender: 'Male',
            phone: '+1-555-1301',
            address: '147 Bullseye Road',
            city: 'Queens',
            postalCode: '11372',
            schoolName: 'Jackson Heights College',
            schoolAddress: '852 College Blvd, Queens, NY 11372',
            schoolHead: 'Dr. Michael Kim',
            heightCm: 182,
            weightKg: 78.3,
            bloodType: 'O+',
            emergencyContact: 'Rebecca Anderson',
            contactAddress: '147 Bullseye Road, Queens, NY 11372',
            contactPhone: '+1-555-1302',
            contactEmail: 'rebecca.anderson@email.com',
            contactRelation: 'Sister',
            dateJoined: '2022-09-12',
          },
        },
        {
          email: 'archer5@archeryclub.com',
          profile: {
            firstName: 'Sophia',
            lastName: 'Martinez',
            dob: '2004-07-18',
            gender: 'Female',
            phone: '+1-555-1401',
            address: '963 Arrow Lane',
            city: 'Manhattan',
            postalCode: '10025',
            schoolName: 'Upper West Side Prep',
            schoolAddress: '741 Prep Street, Manhattan, NY 10025',
            schoolHead: 'Principal Mark Thompson',
            heightCm: 163,
            weightKg: 58.7,
            bloodType: 'AB-',
            emergencyContact: 'Carlos Martinez',
            contactAddress: '963 Arrow Lane, Manhattan, NY 10025',
            contactPhone: '+1-555-1402',
            contactEmail: 'carlos.martinez@email.com',
            contactRelation: 'Father',
            dateJoined: '2023-04-22',
          },
        },
        {
          email: 'archer6@archeryclub.com',
          profile: {
            firstName: 'Alexander',
            lastName: 'Clark',
            dob: '2002-09-25',
            gender: 'Male',
            phone: '+1-555-1501',
            address: '258 Precision Parkway',
            city: 'Bronx',
            postalCode: '10463',
            schoolName: 'Riverdale Country School',
            schoolAddress: '369 Country Road, Bronx, NY 10463',
            schoolHead: 'Dr. Linda White',
            heightCm: 179,
            weightKg: 72.1,
            bloodType: 'A+',
            emergencyContact: 'Helen Clark',
            contactAddress: '258 Precision Parkway, Bronx, NY 10463',
            contactPhone: '+1-555-1502',
            contactEmail: 'helen.clark@email.com',
            contactRelation: 'Mother',
            dateJoined: '2023-01-08',
          },
        },
        {
          email: 'archer7@archeryclub.com',
          profile: {
            firstName: 'Isabella',
            lastName: 'Lewis',
            dob: '2003-11-12',
            gender: 'Female',
            phone: '+1-555-1601',
            address: '741 Aim Avenue',
            city: 'Staten Island',
            postalCode: '10314',
            schoolName: 'Great Kills High School',
            schoolAddress: '159 Kills Road, Staten Island, NY 10314',
            schoolHead: 'Mr. Joseph Garcia',
            heightCm: 167,
            weightKg: 59.8,
            bloodType: 'B+',
            emergencyContact: 'Daniel Lewis',
            contactAddress: '741 Aim Avenue, Staten Island, NY 10314',
            contactPhone: '+1-555-1602',
            contactEmail: 'daniel.lewis@email.com',
            contactRelation: 'Father',
            dateJoined: '2023-05-30',
          },
        },
        {
          email: 'archer8@archeryclub.com',
          profile: {
            firstName: 'Benjamin',
            lastName: 'Walker',
            dob: '2001-06-07',
            gender: 'Male',
            phone: '+1-555-1701',
            address: '852 Focus Street',
            city: 'Brooklyn',
            postalCode: '11230',
            schoolName: 'Midwood High School',
            schoolAddress: '753 Midwood Ave, Brooklyn, NY 11230',
            schoolHead: 'Ms. Rachel Green',
            heightCm: 176,
            weightKg: 70.4,
            bloodType: 'O-',
            emergencyContact: 'Nancy Walker',
            contactAddress: '852 Focus Street, Brooklyn, NY 11230',
            contactPhone: '+1-555-1702',
            contactEmail: 'nancy.walker@email.com',
            contactRelation: 'Mother',
            dateJoined: '2022-11-15',
          },
        },
        {
          email: 'archer9@archeryclub.com',
          profile: {
            firstName: 'Charlotte',
            lastName: 'Hall',
            dob: '2004-02-28',
            gender: 'Female',
            phone: '+1-555-1801',
            address: '456 Score Circle',
            city: 'Queens',
            postalCode: '11435',
            schoolName: 'Jamaica High School',
            schoolAddress: '987 Jamaica Ave, Queens, NY 11435',
            schoolHead: 'Dr. Kevin Brown',
            heightCm: 161,
            weightKg: 54.3,
            bloodType: 'AB+',
            emergencyContact: 'Matthew Hall',
            contactAddress: '456 Score Circle, Queens, NY 11435',
            contactPhone: '+1-555-1802',
            contactEmail: 'matthew.hall@email.com',
            contactRelation: 'Father',
            dateJoined: '2023-06-18',
          },
        },
        {
          email: 'archer10@archeryclub.com',
          profile: {
            firstName: 'Lucas',
            lastName: 'Young',
            dob: '2002-10-14',
            gender: 'Male',
            phone: '+1-555-1901',
            address: '789 Champion Drive',
            city: 'Manhattan',
            postalCode: '10019',
            schoolName: 'Lincoln Center Institute',
            schoolAddress: '123 Lincoln Plaza, Manhattan, NY 10019',
            schoolHead: 'Dr. Amanda Davis',
            heightCm: 174,
            weightKg: 67.9,
            bloodType: 'A-',
            emergencyContact: 'Jennifer Young',
            contactAddress: '789 Champion Drive, Manhattan, NY 10019',
            contactPhone: '+1-555-1902',
            contactEmail: 'jennifer.young@email.com',
            contactRelation: 'Mother',
            dateJoined: '2023-07-25',
          },
        },
      ];

      for (const userData of profilesData) {
        try {
          // Find the user by email
          const user = await this.userService.findByEmailForAuth(userData.email);
          if (!user) {
            this.logger.warn(`User not found for email: ${userData.email}`);
            continue;
          }

          // Check if profile already exists
          try {
            await this.profileService.findByUserId(user.id);
            this.logger.log(`Profile already exists for user: ${userData.email}`);
          } catch {
            // Profile doesn't exist, create it
            await this.profileService.create(user.id, userData.profile);
            this.logger.log(`Profile created for user: ${userData.email}`);
          }
        } catch (error) {
          this.logger.error(`Failed to create profile for ${userData.email}:`, error);
        }
      }
    } catch (error) {
      this.logger.error('Failed to seed profiles:', error);
    }
  }
}