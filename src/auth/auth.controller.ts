/* eslint-disable prettier/prettier */
import { Controller, Post, Body, UsePipes, ValidationPipe, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { User } from './decorators/user.decorator';
import type { CurrentUser } from './decorators/user.decorator';
import { Role } from '../users/entities/role.enum';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'User successfully registered', type: AuthResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 409, description: 'Conflict - email already exists' })
  @UsePipes(new ValidationPipe)
  async register(@Body() registerDto: RegisterDto) {
    return await this.authService.register(registerDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, description: 'User successfully logged in', type: AuthResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid credentials' })
  @UsePipes(new ValidationPipe)
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }

  @Get('profile')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'User profile retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @UseGuards(JwtAuthGuard)
  getProfile(@User() user: CurrentUser) {
    return { user };
  }

  @Get('admin-only')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Admin only endpoint (demo)' })
  @ApiResponse({ status: 200, description: 'Access granted to admin' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  adminOnly(@User() user: CurrentUser) {
    return { message: 'Admin only endpoint', user };
  }

  @Get('coach-or-admin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Coach or Admin endpoint (demo)' })
  @ApiResponse({ status: 200, description: 'Access granted to coach or admin' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.COACH)
  coachOrAdmin(@User() user: CurrentUser) {
    return { message: 'Coach or Admin endpoint', user };
  }

  @Get('my-archers')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get list of archers assigned to the current coach' })
  @ApiResponse({ status: 200, description: 'List of assigned archers retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - invalid or missing token' })
  @ApiResponse({ status: 403, description: 'Forbidden - only coaches can access this endpoint' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COACH)
  async getMyArchers(@User() user: CurrentUser) {
    return await this.authService.getAssignedArchers(user.id);
  }
}