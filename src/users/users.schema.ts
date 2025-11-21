import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({ description: 'randomUUID' })
  id: string;

  @ApiProperty({ description: 'The name of the user' })
  name: string;

  @ApiProperty({ description: 'The age of the user' })
  age: number;

  @ApiProperty({ description: 'Is the user active?' })
  isActive: boolean;
}

export class CreateUserDto {
  @ApiProperty({ description: 'The name of the user' })
  name: string;

  @ApiProperty({ description: 'The age of the user' })
  age: number;

  @ApiProperty({ description: 'Is the user active?' })
  isActive: boolean;
}

export type TUser = {
  id: string;
  name: string;
  age: number;
  isActive: boolean;
};

export type UserPost = Omit<TUser, 'id'>;
