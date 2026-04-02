let nombre = prompt("Ingrese su nombre");
let edad = prompt("Ingrese su edad");
let password = prompt("Ingrese su contraseña");

edad = parseInt(edad);
if (nombre === "" || nombre === null) {
    console.log("Error: El nombre no puede estar vacio");
} else if (edad < 18) {
    console.log("Acceso denegado: Eres menor de edad");
} else if (password.length < 6) {
    console.log("Contraseña inválida: Debe tener al menos 6 caracteres");
} else {
    console.log("Bienvenido al sistema " + nombre);
    edad = edad + 10;
    console.log("En 10 años tendras:" + edad + "años");
    console.log("Resumen del acceso: Usuario " + nombre +", edad futura " + edad +"años, y la contraseña elegida tiene " + password.length +" caracteres.");
    
}
