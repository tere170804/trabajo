
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
//Aqui creamos todas las peticiones utilizando inyección de dependencias
//También creamos las operaciones //Crear, obtener por id, etc...
@Injectable()
export class UsersService {
    findAll(){
        return this.usersRepository.find();
    }

    findAll_id(id:number){
        return this.usersRepository.findOneBy({id});
    }

 // users.service.ts (asumiendo que es un servicio)

async update(id: number, user: UpdateUserDto) {
    // 1. Busca el usuario por ID
    const userFound = await this.usersRepository.findOneBy({ id });

    // 2. Lógica corregida: Si NO se encuentra, lanza el error
    if (!userFound) {
        throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }

    // 3. Corrige la sintaxis de 'const' y el nombre de la variable
    const updateUser = Object.assign(userFound, user);

    // 4. Guarda y retorna la instancia actualizada
    return this.usersRepository.save(updateUser);
}





    constructor(
        @InjectRepository(User) private usersRepository:Repository<User>
    ){}

//método para almacenar un nuevo usuario
create(user:CreateUserDto){
    const newUser=this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
}

}