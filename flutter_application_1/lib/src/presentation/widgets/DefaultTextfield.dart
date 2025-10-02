import 'package:flutter/material.dart';

class DefaultTextfield extends StatelessWidget {
  final String label; //propiedad string
  final IconData icon;//propiedad IconData
  final Function(String text) onChanged;
  final bool obscureText; //función con párametro
  final String? errorText; //nuevo parámetro para mostrar errores

  DefaultTextfield({
    required this.label,
    required this.icon,
    required this.onChanged,
    this.obscureText = false,
    this.errorText,
  });

  @override
  Widget build(BuildContext context) {
    return TextField(
      obscureText: obscureText,//para la contraseña
      onChanged:(text){
        onChanged(text);

      } ,
      decoration: InputDecoration(
        label: Text(
          label,
          style: TextStyle(color: Colors.white),
        ),
        prefixIcon: Icon(icon, color: Colors.white),
        enabledBorder: UnderlineInputBorder(
          borderSide: BorderSide(color: Colors.white),
        ),
        focusedBorder: UnderlineInputBorder(
          borderSide: BorderSide(color: Colors.white),
        ),
        errorText: errorText,
      ),
      style: TextStyle(
        color: Colors.white
      ),
    );
  }
}