/* eslint-disable prettier/prettier */
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards, 
  UsePipes, 
  ValidationPipe,
  ParseUUIDPipe
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiParam,
  ApiBody 
} from '@nestjs/swagger';
import { ProfileService } from '../services/profile.service';
import { CreateProfileDto } from '../dto/create-profile.dto';
import { UpdateProfileDto } from '../dto/update-profile.dto';
import { ProfileResponseDto } from '../dto/profile-response.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { User } from '../../auth/decorators/user.decorator';
import type { CurrentUser } from '../../auth/decorators/user.decorator';
import { Role } from '../../users/entities/role.enum';

@ApiTags('Profiles')
@Controller('profiles')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new profile for the current user' })
  @ApiBody({ type: CreateProfileDto })
  @ApiResponse({ status: 201, description: 'Profile successfully created', type: ProfileResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - profile already exists' })
  @UsePipes(new ValidationPipe())
  async create(
    @Body() createProfileDto: CreateProfileDto,
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.create(user.id, createProfileDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all profiles (Admin only)' })
  @ApiResponse({ status: 200, description: 'Profiles retrieved successfully', type: [ProfileResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async findAll(): Promise<ProfileResponseDto[]> {
    return this.profileService.findAll();
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async getMyProfile(@User() user: CurrentUser): Promise<ProfileResponseDto> {
    return this.profileService.findByUserId(user.id);
  }

  @Get('unassigned-archers')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.COACH)
  @ApiOperation({ summary: 'Get list of archers not assigned to any coach' })
  @ApiResponse({ status: 200, description: 'List of unassigned archers', type: [ProfileResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  async getUnassignedArchers(): Promise<ProfileResponseDto[]> {
    return this.profileService.findUnassignedArchers();
  }

  @Get('assigned-archers')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Get list of all archers assigned to coaches (Admin only)' })
  @ApiResponse({ status: 200, description: 'List of assigned archers', type: [ProfileResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - admin access required' })
  async getAssignedArchers(): Promise<ProfileResponseDto[]> {
    return await this.profileService.findAssignedArchers();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get profile by ID (Admin only)' })
  @ApiParam({ name: 'id', description: 'Profile ID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<ProfileResponseDto> {
    return this.profileService.findOne(id);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get profile by User ID (Admin can access any, users can access their own)' })
  @ApiParam({ name: 'userId', description: 'User ID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - can only access your own profile' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async findByUserId(
    @Param('userId', ParseUUIDPipe) userId: string,
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    // Check authorization: users can only access their own profile, admins can access any
    if (user.role !== 'ADMIN' && userId !== user.id) {
      throw new Error('You can only access your own profile');
    }
    return this.profileService.findByUserId(userId);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiBody({ type: UpdateProfileDto })
  @ApiResponse({ status: 200, description: 'Profile updated successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @UsePipes(new ValidationPipe())
  async updateMyProfile(
    @Body() updateProfileDto: UpdateProfileDto,
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.updateByUserId(user.id, updateProfileDto, user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update profile by ID (User can update their own, Admin can update any)' })
  @ApiParam({ name: 'id', description: 'Profile ID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiBody({ type: UpdateProfileDto })
  @ApiResponse({ status: 200, description: 'Profile updated successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - can only edit your own profile' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @UsePipes(new ValidationPipe())
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProfileDto: UpdateProfileDto,
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.update(id, updateProfileDto, user);
  }

  @Patch('user/:userId')
  @ApiOperation({ summary: 'Update profile by User ID (User can update their own, Admin can update any)' })
  @ApiParam({ name: 'userId', description: 'User ID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiBody({ type: UpdateProfileDto })
  @ApiResponse({ status: 200, description: 'Profile updated successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - can only edit your own profile' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @UsePipes(new ValidationPipe())
  async updateByUserId(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body() updateProfileDto: UpdateProfileDto,
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.updateByUserId(userId, updateProfileDto, user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete profile by ID (User can delete their own, Admin can delete any)' })
  @ApiParam({ name: 'id', description: 'Profile ID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'Profile deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - can only delete your own profile' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @User() user: CurrentUser,
  ): Promise<{ message: string }> {
    await this.profileService.remove(id, user);
    return { message: 'Profile deleted successfully' };
  }

  @Delete('user/:userId')
  @ApiOperation({ summary: 'Delete profile by User ID (User can delete their own, Admin can delete any)' })
  @ApiParam({ name: 'userId', description: 'User ID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'Profile deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - can only delete your own profile' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async removeByUserId(
    @Param('userId', ParseUUIDPipe) userId: string,
    @User() user: CurrentUser,
  ): Promise<{ message: string }> {
    await this.profileService.removeByUserId(userId, user);
    return { message: 'Profile deleted successfully' };
  }

  @Post('assign-coach')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Assign a coach to an archer (Admin only)' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', format: 'uuid', description: 'Archer profile ID' },
        coachId: { type: 'string', format: 'uuid', description: 'Coach user ID' }
      }
    }
  })
  @ApiResponse({ status: 200, description: 'Coach assigned successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - admin access required' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async assignCoach(
    @Body() body: { profileId: string; coachId: string },
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.assignCoach(body.profileId, body.coachId, user);
  }

  @Post('coach-assign-archer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COACH)
  @ApiOperation({ summary: 'Coach assigns themselves to an unassigned archer' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', format: 'uuid', description: 'Archer profile ID to assign to current coach' }
      }
    }
  })
  @ApiResponse({ status: 200, description: 'Archer assigned to coach successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - coach access required or archer already assigned' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async coachAssignArcher(
    @Body() body: { profileId: string },
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.assignCoach(body.profileId, user.id, user);
  }

  @Post('remove-coach-assignment')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.COACH)
  @ApiOperation({ summary: 'Remove coach assignment from archer' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', format: 'uuid', description: 'Archer profile ID to remove coach from' }
      }
    }
  })
  @ApiResponse({ status: 200, description: 'Coach assignment removed successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async removeCoachAssignment(
    @Body() body: { profileId: string },
    @User() user: CurrentUser,
  ): Promise<ProfileResponseDto> {
    return this.profileService.removeCoachAssignment(body.profileId, user);
  }
}