import { Body, Controller, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
//Aqui creamos las rutas
@Controller('users')
export class UsersController {




    @Get ()
    findAll(){
        return this.UsersService.findAll();
    }

    @Get (':id')
    findALL (@Param('id', ParseIntPipe) id:number){
        return this.UsersService.findAll_id(id);
    }
        constructor(private UsersService:UsersService){
        }

    //Principios de una ApiRest hay 4 tipos de petición
        //Get->Obtener
        //Post->Crear
        //Put Patch ->Actualizar
        //Delete ->Borrar

    @Post()//http://localhost:3000/users       ->Post
    create (@Body() user:CreateUserDto ){
        return this.UsersService.create(user);

    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() user:UpdateUserDto) {
        return this.UsersService.update(id, user);
    }   
   
}