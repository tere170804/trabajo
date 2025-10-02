import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { User } from 'src/users/user.entity';
// import { jwtConstants } from './jwt.constants'; // Puedes seguir usando esta constante si la tienes definida
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';

// Define tu constante SECRETA aquí o impórtala de forma segura
const JWT_SECRET = 'TU_CLAVE_SECRETA_SEGURA'; // <-- ¡Reemplaza esto!

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    UsersModule,
    // **********************************************
    // * Paso clave: Descomentar y configurar el JwtModule *
    // **********************************************
    JwtModule.register({
       secret: JWT_SECRET, // Usa tu clave secreta
       signOptions: { expiresIn: '12h' },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
  // También debes EXPORTAR el JwtModule (o al menos el JwtService) 
  // si el UsersModule u otros módulos lo necesitan para la autenticación
  exports: [
    JwtModule // Exportamos el módulo para que otros puedan usar el JwtService
  ]
})
export class AuthModule {}