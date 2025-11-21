/*
https://docs.nestjs.com/controllers#controllers
*/
import { ApiTags } from '@nestjs/swagger';
import { Controller, Get } from '@nestjs/common';

@ApiTags('healthCheck')
@Controller('health-check')
export class HealthCheckController {
  @Get()
  healthCheck(): string {
    return 'OK';
  }

  // Apenas para exemplo de endpoint assíncrono,
  // pode ser utilizado o async sem precisar de adicionar async na classe
  @Get('async')
  async asyncHealthCheck(): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Sim
    return 'OK';
  }
}
