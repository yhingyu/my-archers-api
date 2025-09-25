/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Body, UsePipes, ValidationPipe, Param, UseGuards, Query, Put, Delete, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CreateUserDto } from '../../dto/CreateUserDto.dto';
import { CreateUserWithProfileDto } from '../../dto/create-user-with-profile.dto';
import { UpdateUserDto } from '../../dto/update-user.dto';
import { UserFilterDto } from '../../dto/user-filter.dto';
import { UserCreateResponseDto } from '../../dto/user-response.dto';
import { UserService } from '../../services/user.service';
import { User } from '../../entities/user.entity';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';
import { Role } from '../../entities/role.enum';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Get('coaches')
  @ApiOperation({ summary: 'Get all active coaches' })
  @ApiResponse({ status: 200, description: 'List of all active coaches', type: [User] })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions (Admin/Coach required)' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.COACH)
  async getActiveCoaches(): Promise<User[]> {
    return await this.userService.findActiveCoaches();
  }

  @Get()
  @ApiOperation({ summary: 'Get all users with optional filters' })
  @ApiQuery({ name: 'role', required: false, enum: Role, description: 'Filter by user role' })
  @ApiQuery({ name: 'includeInactive', required: false, type: 'boolean', description: 'Include inactive users' })
  @ApiQuery({ name: 'isActive', required: false, type: 'boolean', description: 'Filter by active status' })
  @ApiQuery({ name: 'includeProfile', required: false, type: 'boolean', description: 'Include user profile information' })
  @ApiResponse({ status: 200, description: 'List of users', type: [User] })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async getUsers(@Query() filters: UserFilterDto): Promise<User[]> {
    return await this.userService.findAllWithFilters(filters);
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully', type: UserCreateResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 409, description: 'Conflict - email already exists' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @UsePipes(new ValidationPipe)
  async createUser(@Body() createUserDto: CreateUserDto): Promise<{ message: string; user: User }> {
    const user = await this.userService.create(createUserDto);
    return {
      message: 'User created successfully',
      user: user
    };
  }

  @Post('create-with-profile')
  @ApiOperation({ summary: 'Create a new user with profile information' })
  @ApiBody({ type: CreateUserWithProfileDto })
  @ApiResponse({ status: 201, description: 'User and profile created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 409, description: 'Conflict - email already exists' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @UsePipes(new ValidationPipe)
  async createUserWithProfile(@Body() createUserWithProfileDto: CreateUserWithProfileDto): Promise<{ message: string; user: User; profile: any }> {
    const result = await this.userService.createWithProfile(createUserWithProfileDto);
    return {
      message: 'User and profile created successfully',
      user: result.user,
      profile: result.profile
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User UUID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'User found', type: User })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async getUserById(@Param('id') id: string): Promise<User> {
    return await this.userService.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user by ID' })
  @ApiParam({ name: 'id', description: 'User UUID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'User updated successfully', type: User })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 409, description: 'Conflict - email already exists' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @UsePipes(new ValidationPipe)
  async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto): Promise<User> {
    return await this.userService.update(id, updateUserDto);
  }

  @Patch(':id/toggle-status')
  @ApiOperation({ summary: 'Toggle user active/inactive status' })
  @ApiParam({ name: 'id', description: 'User UUID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'User status toggled successfully', type: User })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async toggleUserStatus(@Param('id') id: string): Promise<User> {
    return await this.userService.toggleActiveStatus(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiParam({ name: 'id', description: 'User UUID', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async deleteUser(@Param('id') id: string): Promise<{ message: string }> {
    await this.userService.delete(id);
    return { message: 'User deleted successfully' };
  }
}
