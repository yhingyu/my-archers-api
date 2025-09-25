/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, Not } from 'typeorm';
import { Profile } from '../entities/profile.entity';
import { CreateProfileDto } from '../dto/create-profile.dto';
import { UpdateProfileDto } from '../dto/update-profile.dto';
import { ProfileResponseDto } from '../dto/profile-response.dto';
import type { CurrentUser } from '../../auth/decorators/user.decorator';
import { Role } from '../../users/entities/role.enum';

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

  async findArchersByCoachId(coachUserId: string): Promise<ProfileResponseDto[]> {
    const archerProfiles = await this.profileRepository.find({
      where: { coachId: coachUserId },
      relations: ['user'],
    });

    return archerProfiles.map(profile => new ProfileResponseDto(profile));
  }

  async findUnassignedArchers(): Promise<ProfileResponseDto[]> {
    const unassignedProfiles = await this.profileRepository.find({
      where: { coachId: IsNull() },
      relations: ['user'],
    });

    // Filter to only include archer profiles
    const archerProfiles = unassignedProfiles.filter(
      profile => profile.user?.role === Role.ARCHER
    );

    return archerProfiles.map(profile => new ProfileResponseDto(profile));
  }

  async findAssignedArchers(): Promise<ProfileResponseDto[]> {
    const assignedProfiles = await this.profileRepository.find({
      where: { coachId: Not(IsNull()) },
      relations: ['user'],
    });

    // Filter to only include archer profiles
    const archerProfiles = assignedProfiles.filter(
      profile => profile.user?.role === Role.ARCHER
    );

    return archerProfiles.map(profile => new ProfileResponseDto(profile));
  }

  async assignCoach(profileId: string, coachId: string, currentUser: CurrentUser): Promise<ProfileResponseDto> {
    // Authorization check: only admin can assign coaches, or coach can assign themselves (but only to unassigned archers)
    const isAdmin = currentUser.role === 'ADMIN';
    const isCoachSelfAssigning = currentUser.role === 'COACH' && coachId === currentUser.id;

    if (!isAdmin && !isCoachSelfAssigning) {
      throw new ForbiddenException('Only admins can assign coaches, or coaches can assign themselves to unassigned archers');
    }

    const profile = await this.profileRepository.findOne({
      where: { id: profileId },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    if (profile.user?.role !== Role.ARCHER) {
      throw new ForbiddenException('Coach can only be assigned to archer profiles');
    }

    // For coach self-assignment, check if archer is already assigned
    if (isCoachSelfAssigning && profile.coachId) {
      throw new ForbiddenException('This archer is already assigned to a coach');
    }

    // Store previous coach info for admin assignment (replacement)
    const previousCoachId = profile.coachId;
    const now = new Date();

    // Update assignment
    profile.coachId = coachId;
    profile.coachAssignedDate = now;

    // If replacing a coach, set removal date for the previous assignment
    if (previousCoachId && isAdmin) {
      profile.coachRemovedDate = now;
    } else {
      profile.coachRemovedDate = undefined; // Clear removal date for new assignment
    }

    const updatedProfile = await this.profileRepository.save(profile);
    return new ProfileResponseDto(updatedProfile);
  }

  async removeCoachAssignment(profileId: string, currentUser: CurrentUser): Promise<ProfileResponseDto> {
    const profile = await this.profileRepository.findOne({
      where: { id: profileId },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    // Authorization check: admin can remove any assignment, coach can only remove their own assignments
    const isAdmin = currentUser.role === 'ADMIN';
    const isOwnAssignment = currentUser.role === 'COACH' && profile.coachId === currentUser.id;

    if (!isAdmin && !isOwnAssignment) {
      throw new ForbiddenException('You can only remove your own coach assignments');
    }

    if (!profile.coachId) {
      throw new ForbiddenException('This archer is not assigned to any coach');
    }

    // Remove assignment
    profile.coachId = undefined;
    profile.coachRemovedDate = new Date();

    const updatedProfile = await this.profileRepository.save(profile);
    return new ProfileResponseDto(updatedProfile);
  }
}