/*Actividad a realizar:
Trabajando con Programación Orientada a Objetos
• Crear una clase Persona o Usuario que tenga sus propiedades (por
ejemplo: Nombre, Apellido, Email, etc)
• Crear varias instancias de la clase
• Crear una array insertando las instancias de la clase*/ 
/*
const usuario = [
    {nombre: "Juan",apellido: "Pérez", legajo: 139839, email: "juanPerez@mail.com"},
    {nombre: "María",apellido: "Gómez", legajo: 139840, email:"MariaGomez@gmail.com"},
    {nombre: "Luis",apellido: "Rodríguez", legajo: 139841, email:"Luis302@hotmail.com"},
    {nombre: "Ana",apellido: "Fernández", legajo: 139842, email:"Anita_mail@mail.com"},
    {nombre: "Carlos",apellido: "López", legajo: 139843, email:"LopezJuanCarlos@outlook.es"}
];*/



class Usuario {
    /*propiedades*/
    nombre; apellido; email; edad;
    
    /*constructor*/
    constructor(nombre, apellido, email, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.email = email;
        this.edad = edad;
    }}

    const Usuarios=[];

   function AgregarUsuario() {
        let nombre = prompt("Ingrese su nombre: ");
        let apellido = prompt("Ingrese su apellido: ");
        let email = prompt("Ingrese su email: ");
        let edad = parseInt(prompt("Ingrese su edad: "));
        Usuarios.push(new Usuario (nombre,apellido,email,edad))
}
Usuarios.push(
    new Usuario("Sofía", "Martínez", "sof@mail.com", 34),
    new Usuario("Diego", "Hernández", "diego@mail.com", 28),
    new Usuario("Lucía", "García", "Garcia_Lucia@hotmail.com", 22)
);

Usuarios.forEach(usuario => {
    console.log("Lista de usuarios:");
    console.log(`Nombre: ${usuario.nombre}, Apellido: ${usuario.apellido}, Email: ${usuario.email}, Edad: ${usuario.edad}`);
});

const filtroEdad = (edad) =>  {
    return empleados.filter(empleado => empleado.edad >= 18); 
};

const usuariosMayores = filtroEdad(18);

