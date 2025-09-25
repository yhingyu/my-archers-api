/* eslint-disable prettier/prettier */
import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/CreateUserDto.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserFilterDto } from '../dto/user-filter.dto';
import { Role } from '../entities/role.enum';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async findWithFilters(filters: UserFilterDto): Promise<User[]> {
    const whereConditions: Partial<User> = {};

    // Apply role filter
    if (filters.role) {
      whereConditions.role = filters.role;
    }

    // Apply active status filter
    if (filters.isActive !== undefined) {
      whereConditions.isActive = filters.isActive;
    } else if (!filters.includeInactive) {
      // By default, only show active users unless includeInactive is true
      whereConditions.isActive = true;
    }

    const queryOptions: FindManyOptions<User> = {
      where: whereConditions,
      order: {
        created_at: 'DESC'
      }
    };

    // Include profile relations if requested
    if (filters.includeProfile) {
      queryOptions.relations = ['profile'];
    }

    return await this.userRepository.find(queryOptions);
  }

  async findActiveCoaches(): Promise<User[]> {
    return await this.userRepository.find({
      where: { 
        role: Role.COACH,
        isActive: true
      },
      relations: ['profile'],
      order: {
        created_at: 'DESC'
      }
    });
  }

  async findById(id: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { email } });
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Check if email already exists
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const newUser = this.userRepository.create(createUserDto);
    return await this.userRepository.save(newUser);
  }

  async update(id: string, updateData: UpdateUserDto): Promise<User | null> {
    // Check if user exists
    const existingUser = await this.findById(id);
    if (!existingUser) {
      return null;
    }

    // Check for email uniqueness if email is being updated
    if (updateData.email && updateData.email !== existingUser.email) {
      const userWithEmail = await this.findByEmail(updateData.email);
      if (userWithEmail) {
        throw new ConflictException('Email already exists');
      }
    }

    await this.userRepository.update(id, updateData);
    return await this.findById(id);
  }

  async toggleActiveStatus(id: string): Promise<User | null> {
    const user = await this.findById(id);
    if (!user) {
      return null;
    }

    const updatedData: UpdateUserDto = { isActive: !user.isActive };
    await this.userRepository.update(id, updatedData);
    return await this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.userRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}