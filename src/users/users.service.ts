// src/users/users.service.ts

import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt'; // Importamos o bcrypt
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) {}

    // 1. CRIAÇÃO DE USUÁRIO (COM CRIPTOGRAFIA DE SENHA)
    async create(createUserDto: CreateUserDto) {
        
        // GERAÇÃO do SALT e HASH
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

        // Cria a entidade com a senha criptografada
        const userWithHashedPassword = this.usersRepository.create({
            ...createUserDto,
            password: hashedPassword, 
        });
        
        // Salva no banco
        return this.usersRepository.save(userWithHashedPassword);
    }
    
    // 2. BUSCA POR E-MAIL (ESSENCIAL PARA O LOGIN/AUTENTICAÇÃO)
    async findOneByEmail(email: string): Promise<User | null> {
        // Busca o usuário usando o método findOne do TypeORM
        return this.usersRepository.findOne({ where: { email } });
    }

    // 3. MÉTODOS CRUD PADRÃO
    
    // Este método é apenas um placeholder por enquanto
    findAll() {
        return `This action returns all users`;
    }
    
    // Este método é apenas um placeholder por enquanto
    findOne(id: number) {
        return `This action returns a #${id} user`;
    }
    
    // Este método é apenas um placeholder por enquanto
    update(id: number, updateUserDto: UpdateUserDto) {
        return `This action updates a #${id} user`;
    }
    
    // Este método é apenas um placeholder por enquanto
    remove(id: number) {
        return `This action removes a #${id} user`;
    }
}