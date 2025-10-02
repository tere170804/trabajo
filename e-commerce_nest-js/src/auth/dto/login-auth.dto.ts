import { IsNotEmpty, IsString, IsEmail, MinLength } from 'class-validator';
export class LoginAuthDto {
    
    @IsNotEmpty()
    @IsString({ message: 'El email debe ser un texto' })
    @IsEmail()
    email:string

    @IsNotEmpty()
    @IsString()
    password:string
}