import 'package:flutter_application_1/src/presentation/pages/auth/register/RegisterBlocState.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:rxdart/rxdart.dart';

class RegisterBlocCubit extends Cubit<RegisterBlocState>{
RegisterBlocCubit(): super(RegisterInitial());

//Mapear los elementos que tenemos en el formulario de registro
final _nameController= BehaviorSubject<String>();
final _lastnameController= BehaviorSubject<String>();
final _emailController= BehaviorSubject<String>();
final _phoneController= BehaviorSubject<String>();
final _passwordController= BehaviorSubject<String>();
final _confirmPasswordController= BehaviorSubject<String>();
//para obtener la información
Stream<String> get nameStream =>_nameController.stream;
Stream<String> get lastnameStream =>_lastnameController.stream;
Stream<String> get emailStream =>_emailController.stream;
Stream<String> get phoneStream =>_phoneController.stream;
Stream<String> get passwordStream =>_passwordController.stream;
Stream<String> get confirmStream =>_confirmPasswordController.stream;


Stream<bool> get validateForm =>
    Rx.combineLatest6(
      nameStream, 
      lastnameStream,
      emailStream,
      phoneStream,
      passwordStream,
      confirmStream, // <-- Agrega este stream
      (a, b, c, d, e, f) => true, // <-- Ajusta la función a seis parámetros
    );

void changeName(String name)
{
  if(name.isNotEmpty && name.length<2){
    _nameController.sink.addError('El nombre es muy corto');
  }
  else{
    _nameController.add(name);
  }
}

void changelasname(String lasname)
{
  if(lasname.isNotEmpty && lasname.length<2){
    _lastnameController.sink.addError('El apellido es muy corto');
  }
  else{
    _lastnameController.sink.add(lasname);
  }
}
void changeEmail(String email) {
    bool emailFormatValid =
    RegExp(r"^[a-zA-Z0-9.a-zA-Z0-9.!#$%&'*+-/=?^_`{|}~]+@[a-zA-Z0-9]+\.[a-zA-Z]+")
      .hasMatch(email);
    if (email.isNotEmpty && email.length < 5) {
      _emailController.sink.addError('Al menos 5 caracteres');
    }
    else if(email.isNotEmpty && !emailFormatValid) {
      _emailController.sink.addError('El email no es valido');
    }
    else {
      _emailController.sink.add(email);
    }
  }

void changePhone(String phone)
{
  if(phone.isNotEmpty && phone.length<10){
  _phoneController.sink.addError('No es un numero de teléfono válido');
  }
  else{
    _phoneController.sink.add(phone);
  }
}

void changePassword(String password)
{
  if(password.isNotEmpty && password.length<6){
    _passwordController.sink.addError('Al menos 6 caracteres');
  }
  else{
    _passwordController.sink.add(password);
  }
}
void changeConfirmPassword(String confirmpassword)
{
  if(confirmpassword.isNotEmpty && confirmpassword.length<6){
    _confirmPasswordController.sink.addError('Al menos 6 caracteres');
  }
  else if(confirmpassword != _passwordController.value){
    _confirmPasswordController.sink.addError('Las contraseñas no coinciden');

  }
  else{
    _confirmPasswordController.sink.add(confirmpassword);
  }

}

void dispose()
{
  changeName('');
  changelasname('');
  changeEmail('');
  changePhone('');
  changePassword('');
  changeConfirmPassword('');
}

void register() {
  // Aquí puedes agregar la lógica de registro, por ejemplo:
print('Nombre: ${_nameController.value}');
print('Apellido: ${_lastnameController.value}');
  // Aquí podrías emitir un estado, llamar a una API, etc.
}

}