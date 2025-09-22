// variables
let nombre = prompt("Ingrese su nombre");
alert("Hola " + nombre);
console.log("Hola " + nombre);

// OBJETOS
const gatos = [
    {nombre: "Michi", color: "Gris",},
    {nombre: "Pelusa", color: "Blanco"},
    {nombre: "Manchas", color: "Negro"},
    {nombre: "Nieve", color: "Blanco"}
];

gatos.forecha((gato) => {
    console.log("El gato " + gato.nombre + " es de color " + gato.color);
});
