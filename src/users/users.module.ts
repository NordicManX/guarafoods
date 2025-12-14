// src/users/users.module.ts

import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm'; // Importe TypeOrmModule AQUI
import { User } from './entities/user.entity'; // Importe a Entidade AQUI

@Module({
  imports: [
    // Registra a Entidade no módulo
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Exporta o UsersService para uso em outros módulos
})
export class UsersModule {}
