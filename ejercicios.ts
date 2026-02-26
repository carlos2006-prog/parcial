//ejercicio numero 1

class Persona {
    public nombre: string;
    public apellido: string;
    public telefono: string;
    public correo: string;
    private codIdentificacion: string;

    constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }
}

const persona1 = new Persona(
    "Carlos",
    "Garcia",
    "7777-8888",
    "carlos@gmail.com",
    "ID12345"
);

// Imprimir atributos (sin métodos)
console.log("Nombre:", persona1.nombre);
console.log("Apellido:", persona1.apellido);
console.log("Teléfono:", persona1.telefono);
console.log("Correo:", persona1.correo);



//ejercicio numero 2

class Producto {
    public nombre: string;
    public precio: number;
    public cantidad: number;

    constructor(nombre: string, precio: number, cantidad: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    calcularPago(descuento: number): void {
        let subtotal = this.precio * this.cantidad;
        let montoDescuento = subtotal * (descuento / 100);
        let iva = (subtotal - montoDescuento) * 0.13;
        let total = subtotal - montoDescuento + iva;

        console.log("****Cantidad de producto:", this.cantidad, "*****");
        console.log("****Precio: $", this.precio, "*****");
        console.log("****Descuento: $", montoDescuento.toFixed(2), "*****");
        console.log("****Iva: $", iva.toFixed(2), "*****");
        console.log("****Total a pagar: $", total.toFixed(2), "*****");
    }
}


//ejercicio numero 3


class EdadPersona {
    public fechaNacimiento: Date;

    constructor(fechaNacimiento: string) {
        this.fechaNacimiento = new Date(fechaNacimiento);
    }

    calcularEstado(): void {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();

        const mes = hoy.getMonth() - this.fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNacimiento.getDate())) {
            edad--;
        }

        let estado: string;

        if (edad >= 0 && edad <= 2) {
            estado = "Bebé";
        } else if (edad > 2 && edad <= 10) {
            estado = "Niño/Niña";
        } else if (edad > 10 && edad <= 14) {
            estado = "Pre-adolescente";
        } else if (edad > 14 && edad <= 17) {
            estado = "Adolescente";
        } else if (edad >= 18 && edad <= 30) {
            estado = "Joven";
        } else if (edad > 30 && edad <= 50) {
            estado = "Adulto";
        } else {
            estado = "Adulto mayor";
        }

        console.log("Edad:", edad);
        console.log("Estado:", estado);
    }
}
