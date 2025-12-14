// src/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module'; // Vamos precisar do UsersService
import { PassportModule } from '@nestjs/passport'; 
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    UsersModule, // Para acessar o UsersService (buscar usuário por email)
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: 'SUA_CHAVE_SECRETA_MUITO_FORTE', // SUBSTITUA! Use uma string longa e complexa!
      signOptions: { expiresIn: '7d' }, // O token expira em 7 dias
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [JwtModule, PassportModule], // Exportamos para que outros módulos possam usar JWT
})
export class AuthModule {}