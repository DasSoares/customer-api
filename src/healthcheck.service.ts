/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthCheckService {
  checkHealth(): string {
    return 'OK';
  }
}
