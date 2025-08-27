import { match } from 'assert';
import readline from 'readline';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
// 1.	Solicita un número al usuario y muestra el cuadrado de ese número y su raíz cuadrada


// 2.	Un programa de sorteos necesita generar un número aleatorio entre 0 y 29 para asignar un premio.
// rl.question("ingresa un numero:", (num)=>{
//     const numero = Number(num);

//     console.log(`el cuadrado es :` + (numero * numero));
//     console.log(`la raiz cuadrada es :` + Math.sqrt(numero));

//     rl.close();
// })
// rl.question("presiona enter para generar un numero del sorteo:",()=>{
//     const numeroAlealtorio = Math.floor(Math.random () * 30);
//     console.log(`el ganandor del sorteo es:`, + (numeroAlealtorio));
//     rl.close();
// })

// 3.	Una tienda de electrodomésticos necesita encontrar el precio más barato
//  y el más caro de su lista de precios: [30, 52, 35, 1, 12, -3].


// rl.question("Ingresa los precios separados por comas: ", (entrada) => {
//     const precios = entrada.split(',').map(Number); // convierte a números

//     const precioMin = Math.min(...precios);
//     const precioMax = Math.max(...precios);

//     console.log("El precio más barato es: " + precioMin);
//     console.log("El precio más caro es: " + precioMax);

//     rl.close();
// });

// 4.	Un edificio tiene 10 habitaciones por piso. 
// El usuario ingreso el número de habitaciones en el que se encuentra
//  (ejemplo: habitación 25).
//  El programa debe calcular y mostrar en qué piso está. Deberá pedir el número de la 
//  habitación,
//  dividir el número de habitaciones entre 10 y redondear hacia arriba y mostrar el piso correspondiente.

rl.question("Ingresa el número de la habitación: ", (numHab) => {
    const habitacion = Number(numHab);
    const piso = Math.ceil(habitacion / 10); // divide entre 10 y redondea hacia arriba

    console.log("La habitación " + habitacion + " está en el piso " + piso);

    rl.close();
});