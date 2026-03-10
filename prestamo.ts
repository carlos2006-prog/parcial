import * as readline from "readline";

class Persona {
    nombre: string;
    fechaNacimiento: string;
    estado: string;
    sueldo: number;

    constructor(nombre: string, fechaNacimiento: string, estado: string, sueldo: number) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;0
        this.sueldo = sueldo;
    }

    calcularEdad(): number {
        const nacimiento = new Date(this.fechaNacimiento);
        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        return edad;
    }
}

function evaluarPrestamo(persona: Persona): number {

    const edad = persona.calcularEdad();
    const sueldo = persona.sueldo;

    if (persona.estado === "casado") {
        if (edad > 22 && sueldo >= 450 && sueldo <= 600) return 2000;
        if (edad > 32 && sueldo >= 601 && sueldo <= 1000) return 3000;
    }

    if (persona.estado === "soltero") {
        if (edad > 22 && sueldo >= 400 && sueldo <= 600) return 2500;
        if (edad > 30 && sueldo >= 601 && sueldo <= 1000) return 3500;
    }

    if (persona.estado === "viudo") {
        if (edad > 35 && sueldo >= 600 && sueldo <= 1500) return 4000;
    }

    return 0;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nombre: ", (nombre) => {

    rl.question("Fecha de nacimiento (YYYY-MM-DD): ", (fecha) => {

        rl.question("Estado familiar: ", (estado) => {

            rl.question("Sueldo: ", (sueldoInput) => {

                const sueldo = parseFloat(sueldoInput);

                const persona = new Persona(nombre, fecha, estado, sueldo);

                const prestamo = evaluarPrestamo(persona);

                const edad = persona.calcularEdad();

                console.log(`${persona.nombre}, ${persona.estado} de ${edad} años con un sueldo de $${persona.sueldo}`);

                if (prestamo > 0) {
                    console.log(`Se le permite otorgar el préstamo de $${prestamo}`);
                } else {
                    console.log("No cumple con los requisitos para préstamo");
                }

                rl.close();

            });

        });

    });

});