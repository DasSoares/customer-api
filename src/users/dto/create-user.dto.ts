import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 30 })
  age: number;

  @ApiProperty({ example: true })
  isActive: boolean;
}
