/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from '../entities/profile.entity';
import { CreateProfileDto } from '../dto/create-profile.dto';
import { UpdateProfileDto } from '../dto/update-profile.dto';
import { ProfileResponseDto } from '../dto/profile-response.dto';
import type { CurrentUser } from '../../auth/decorators/user.decorator';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
  ) {}

  async create(userId: string, createProfileDto: CreateProfileDto): Promise<ProfileResponseDto> {
    // Check if profile already exists for this user
    const existingProfile = await this.profileRepository.findOne({
      where: { userId },
    });

    if (existingProfile) {
      throw new ForbiddenException('Profile already exists for this user');
    }

    const profile = this.profileRepository.create({
      ...createProfileDto,
      userId,
    });

    const savedProfile = await this.profileRepository.save(profile);
    return new ProfileResponseDto(savedProfile);
  }

  async findAll(): Promise<ProfileResponseDto[]> {
    const profiles = await this.profileRepository.find({
      relations: ['user'],
    });
    return profiles.map(profile => new ProfileResponseDto(profile));
  }

  async findOne(id: string): Promise<ProfileResponseDto> {
    const profile = await this.profileRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return new ProfileResponseDto(profile);
  }

  async findByUserId(userId: string): Promise<ProfileResponseDto> {
    const profile = await this.profileRepository.findOne({
      where: { userId },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found for this user');
    }

    return new ProfileResponseDto(profile);
  }

  async update(
    id: string, 
    updateProfileDto: UpdateProfileDto, 
    currentUser: CurrentUser
  ): Promise<ProfileResponseDto> {
    const profile = await this.profileRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    // Authorization check: user can edit their own profile, admin can edit anyone's
    if (currentUser.role !== 'ADMIN' && profile.userId !== currentUser.id) {
      throw new ForbiddenException('You can only edit your own profile');
    }

    // Update the profile
    Object.assign(profile, updateProfileDto);
    const updatedProfile = await this.profileRepository.save(profile);

    return new ProfileResponseDto(updatedProfile);
  }

  async updateByUserId(
    userId: string, 
    updateProfileDto: UpdateProfileDto, 
    currentUser: CurrentUser
  ): Promise<ProfileResponseDto> {
    const profile = await this.profileRepository.findOne({
      where: { userId },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found for this user');
    }

    // Authorization check: user can edit their own profile, admin can edit anyone's
    if (currentUser.role !== 'ADMIN' && userId !== currentUser.id) {
      throw new ForbiddenException('You can only edit your own profile');
    }

    // Update the profile
    Object.assign(profile, updateProfileDto);
    const updatedProfile = await this.profileRepository.save(profile);

    return new ProfileResponseDto(updatedProfile);
  }

  async remove(id: string, currentUser: CurrentUser): Promise<void> {
    const profile = await this.profileRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    // Authorization check: user can delete their own profile, admin can delete anyone's
    if (currentUser.role !== 'ADMIN' && profile.userId !== currentUser.id) {
      throw new ForbiddenException('You can only delete your own profile');
    }

    await this.profileRepository.remove(profile);
  }

  async removeByUserId(userId: string, currentUser: CurrentUser): Promise<void> {
    const profile = await this.profileRepository.findOne({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found for this user');
    }

    // Authorization check: user can delete their own profile, admin can delete anyone's
    if (currentUser.role !== 'ADMIN' && userId !== currentUser.id) {
      throw new ForbiddenException('You can only delete your own profile');
    }

    await this.profileRepository.remove(profile);
  }
}