import { IsNotEmpty, IsString, IsEmail, MinLength } from 'class-validator';

export class RegisterAuthDto {
    @IsNotEmpty({ message: 'El nombre no debe ir vacío' })
    @IsString({ message: 'El nombre debe ser un texto' })
    name: string;

    @IsNotEmpty({ message: 'El apellido no debe ir vacío' })
    @IsString({ message: 'El apellido debe ser un texto' })
    lastname: string;

    @IsNotEmpty({ message: 'El email no debe ir vacío' })
    @IsString({ message: 'El email debe ser un texto' })
    @IsEmail({}, { message: 'El correo electrónico no es válido' })
    email: string;

    @IsNotEmpty({ message: 'La contraseña no debe ir vacía' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    password: string;

    @IsNotEmpty({ message: 'El teléfono no debe ir vacío' })
    @IsString({ message: 'El teléfono debe ser un texto' })
    phone: string;
}
