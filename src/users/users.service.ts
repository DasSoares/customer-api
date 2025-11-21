import { Injectable, Logger } from '@nestjs/common';
import { TUser, UserDto } from './users.schema';
import { CreateUserDto } from './users.schema';
import { randomUUID } from 'crypto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  private readonly users: TUser[] = [];

  getUsers(): TUser[] {
    this.logger.debug('Getting all users from database');
    return this.users;
  }

  findOne(id: string): TUser | undefined {
    this.logger.debug(`Finding user with ID: ${id}`);
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      return {} as TUser;
    }
    return user;
  }

  createUser(data: CreateUserDto): UserDto {
    try {
      const user = { id: randomUUID(), ...data };
      this.users.push(user);
      this.logger.log(`User created successfully: ${data.name}`);
      return user;
    } catch (error) {
      this.logger.error(`Error creating user: ${error}`);
      throw error;
    }
  }
}
