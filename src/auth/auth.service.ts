// src/auth/auth.service.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto'; // Iremos criar este DTO

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    // 1. Busca o usuário pelo email (iremos adicionar esse método no UsersService)
    const user = await this.usersService.findOneByEmail(email); 

    if (user) {
      // 2. Compara a senha fornecida com o hash salvo no BD
      const isMatch = await bcrypt.compare(pass, user.password); 

      if (isMatch) {
        // Se a senha for correta, removemos a senha do objeto antes de retornar
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...result } = user; 
        return result;
      }
    }
    // Se não encontrou o usuário ou a senha está errada
    return null; 
  }
  
  // Função que será chamada na rota POST /auth/login
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);

    if (!user) {
        throw new UnauthorizedException('Credenciais inválidas');
    }

    // Payload (o que estará dentro do token): id e role são cruciais
    const payload = { email: user.email, sub: user.id, role: user.role };

    // Retorna o Token JWT
    return {
      access_token: this.jwtService.sign(payload),
      user: {
          id: user.id,
          name: user.name,
          role: user.role
      }
    };
  }
}