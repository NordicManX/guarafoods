// src/users/dto/create-user.dto.ts

// Define o formato esperado para a criação de um usuário
export class CreateUserDto {
    name: string;
    email: string;
    password: string;
    role: string; // Ex: 'cliente', 'entregador', 'admin'
    phone: string;
}