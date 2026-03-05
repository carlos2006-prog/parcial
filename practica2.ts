// EJERCICIO 1 - Clasificación de Nota

import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la nota del estudiante: ", (input) => {

    let nota = parseFloat(input);

    if (nota >= 9 && nota <= 10) {
        console.log("Estado: Excelente");
    } else if (nota >= 7 && nota < 9) {
        console.log("Estado: Bueno");
    } else if (nota >= 6 && nota < 7) {
        console.log("Estado: Regular");
    } else if (nota < 6) {
        console.log("Estado: Reprobado");
    } else {
        console.log("Nota inválida");
    }

    rl.close();
});


// EJERCICIO 2 - Sistema de Autenticación

import * as readline from 'readline';

const rl2 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Usuario predefinido
const usuarioCorrecto = "admin";
const passwordCorrecta = "1234";
const rol = 1; // Cambiar a 2 o 3 para probar

rl2.question("Ingrese usuario: ", (user) => {

    rl2.question("Ingrese contraseña: ", (pass) => {

        if (user === usuarioCorrecto && pass === passwordCorrecta) {

            if (rol === 1) {
                console.log("Bienvenido Administrador");
            } else if (rol === 2) {
                console.log("Bienvenido Cliente");
            } else if (rol === 3) {
                console.log("Bienvenido Invitado");
            }

        } else {
            console.log("Usuario o contraseña incorrecto");
        }

        rl2.close();
    });

});