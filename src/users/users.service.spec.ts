// src/users/users.service.ts

import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm'; // Importe AQUI
import { Repository } from 'typeorm';
import { User } from './entities/user.entity'; // Importe AQUI

@Injectable()
export class UsersService {
  // 1. Injeta o repositório da Entidade User
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // 2. Implementa o método create para salvar no banco
  create(createUserDto: CreateUserDto) {
    // Cria uma nova instância da Entidade com os dados do DTO
    const newUser = this.usersRepository.create(createUserDto); 
    
    // Salva a entidade no banco de dados e retorna o resultado
    return this.usersRepository.save(newUser); 
    
    // Obs: A criptografia da senha virá em um passo futuro.
  }

  // Os outros métodos (findAll, findOne, update, remove) mantemos por enquanto,
  // mas vamos focar apenas no 'create' para o teste.
  findAll() {
    return `This action returns all users`;
  }
  findOne(id: number) {
    return `This action returns a #${id} user`;
  }
  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }
  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}