console.log("piramide centrada");

let filas = 5;

for(let i = 1; i <= filas; i++){

    let espacios = " ".repeat(filas - i);
    let asteriscos = "*".repeat(i * 2 - 1);

    console.log(espacios + asteriscos);
}