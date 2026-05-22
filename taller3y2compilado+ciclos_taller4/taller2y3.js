// taller 2

const porcentajeIVA = 0.19;
let precioProducto = 50000;
let valorIVA = precioProducto * porcentajeIVA;
let precioTotal = precioProducto + valorIVA;
console.log("IVA:", valorIVA);
console.log("TOTAL:", precioTotal);
precioProducto = 120000;
valorIVA = precioProducto * porcentajeIVA;
precioTotal = precioProducto + valorIVA;
console.log("nuevo IVA:", valorIVA);
console.log("nuevo Total:", precioTotal);
let numero = 10;
console.log(typeof numero);
let nombre = "jefferson";
console.log(typeof nombre);
let activo = true;
console.log(typeof activo);
let vacio;
console.log(typeof vacio); 

// taller 3 parte 2
// a

let edad = 20;
let tieneEntrada = true;

if (edad >= 18) {
    if (tieneEntrada == true) {
        console.log("¡Bienvenido!");
    } else {
        console.log("Acceso denegado: Se requiere entrada");
    }
} else {
    console.log("Acceso denegado: Menor de edad");
}


// b

let puntaje = 3;

switch (puntaje) {
    case 1:
        console.log("Principiante");
        break;

    case 2:
        console.log("Pro");
        break;

    case 3:
        console.log("Maestro");
        break;

    default:
        console.log("Puntaje no válido");
}


