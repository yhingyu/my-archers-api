/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException, UnauthorizedException, Inject, forwardRef } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/CreateUserDto.dto';
import { CreateUserWithProfileDto } from '../dto/create-user-with-profile.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserFilterDto } from '../dto/user-filter.dto';
import { ProfileService } from '../../profiles/services/profile.service';
import { ProfileResponseDto } from '../../profiles/dto/profile-response.dto';
import { CreateProfileDto } from '../../profiles/dto/create-profile.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    @Inject(forwardRef(() => ProfileService))
    private readonly profileService: ProfileService,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.findAll();
  }

  async findAllWithFilters(filters: UserFilterDto): Promise<User[]> {
    return await this.userRepository.findWithFilters(filters);
  }

  async findActiveCoaches(): Promise<User[]> {
    return await this.userRepository.findActiveCoaches();
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }

  async findByEmailForAuth(email: string): Promise<User | null> {
    return await this.userRepository.findByEmail(email);
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Hash password before saving
    const hashedPassword = await this.hashPassword(createUserDto.password);
    const userWithHashedPassword = {
      ...createUserDto,
      password: hashedPassword,
    };
    return await this.userRepository.create(userWithHashedPassword);
  }

  async update(id: string, updateData: UpdateUserDto): Promise<User> {
    // Hash password if it's being updated
    if (updateData.password) {
      updateData.password = await this.hashPassword(updateData.password);
    }
    
    const updatedUser = await this.userRepository.update(id, updateData);
    if (!updatedUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return updatedUser;
  }

  async toggleActiveStatus(id: string): Promise<User> {
    const updatedUser = await this.userRepository.toggleActiveStatus(id);
    if (!updatedUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return updatedUser;
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.userRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.findByEmailForAuth(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.comparePasswords(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  async createWithProfile(createUserWithProfileDto: CreateUserWithProfileDto): Promise<{ user: User; profile: ProfileResponseDto | null }> {
    // Extract user fields
    const { email, password, role, isActive, ...profileData } = createUserWithProfileDto;
    
    const createUserDto: CreateUserDto = {
      email,
      password,
      role,
      isActive,
    };

    // Create user first
    const user = await this.create(createUserDto);

    // Create profile if profile data is provided
    let profile: ProfileResponseDto | null = null;
    const profileKeys = Object.keys(profileData) as Array<keyof typeof profileData>;
    const hasProfileData = profileKeys.some(key => {
      const value = profileData[key];
      return value !== undefined && value !== null && value !== '';
    });
    
    if (hasProfileData) {
      // Remove empty values from profile data
      const cleanProfileData: Partial<CreateProfileDto> = {};
      profileKeys.forEach(key => {
        const value = profileData[key];
        if (value !== undefined && value !== null && value !== '') {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          (cleanProfileData as any)[key] = value;
        }
      });
      
      if (Object.keys(cleanProfileData).length > 0) {
        profile = await this.profileService.create(user.id, cleanProfileData as CreateProfileDto);
      }
    }

    return { user, profile };
  }

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  private async comparePasswords(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}