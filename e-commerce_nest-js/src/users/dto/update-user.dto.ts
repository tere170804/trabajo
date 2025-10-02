import { IsNotEmpty, IsString, isString} from "class-validator";

export class UpdateUserDto {
    @IsNotEmpty()
    @IsString()
    name?:string;
    @IsNotEmpty()
    @IsString()
    email?:string;
    @IsNotEmpty()
    @IsString()
    password?:string;
}