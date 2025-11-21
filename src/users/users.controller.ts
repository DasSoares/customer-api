import { ApiResponse, ApiOperation, ApiTags, ApiParam } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Logger, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UserDto } from './users.schema';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  private readonly logger = new Logger(UsersController.name);

  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({
    summary: 'Retrieve all users',
    description: 'Fetches a list of all users.',
  })
  @ApiResponse({ status: 200, type: [UserDto] })
  getUsers(): UserDto[] {
    this.logger.log('Fetching all users');
    return this.usersService.getUsers();
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: UserDto })
  @ApiParam({
    name: 'id',
    description: 'randomUUID',
    type: String,
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  getUserById(@Param('id') id: string): UserDto | undefined {
    console.log('Fetching user by ID:', id);
    this.logger.log('Fetching user by ID');
    return this.usersService.findOne(id);
  }

  @Post()
  @ApiResponse({ status: 201, type: UserDto })
  postData(@Body() data: CreateUserDto): UserDto {
    this.logger.log(`create-user payload: ${JSON.stringify(data)}`);
    const user = this.usersService.createUser(data);
    return user;
  }
}
