import { HealthCheckModule } from './healthCheck.module';
// Esse appModule é o principal módulo da aplicação NestJS
// Ele importa o módulo de usuários para gerenciar funcionalidades relacionadas a usuários.
// podendo ser expandido com mais módulos conforme a aplicação cresce.
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';

@Module({
  imports: [HealthCheckModule, UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
