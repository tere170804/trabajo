import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Body } from '@nestjs/common/decorators';
import { RegisterAuthDto } from './dto/register-auth.dto';


@Controller('auth')
export class AuthController {

    constructor(private authService:AuthService){}
    @Post('register')
    register(@Body() user: RegisterAuthDto){
        return this.authService.register(user);

    
    }
    
    @Post('login')
    login(@Body() user){
        return this.authService.login(user);
    }


}
