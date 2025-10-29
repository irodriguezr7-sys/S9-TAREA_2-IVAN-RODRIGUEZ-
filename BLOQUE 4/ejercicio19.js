//Ejercicio 19: Mostrar tablas de multiplicar de varios números
//Descripción:
//Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
//Entrada:
//numeros = [3, 5]
//Proceso:
//Ciclo externo: recorrer cada número.
//Ciclo interno: multiplicar del 1 al 10.
//Salida esperada:
//Tabla del 3:
//3, 6, 9, 12, 15, 18, 21, 24, 27, 30
//Tabla del 5:
//5, 10, 15, 20, 25, 30, 35, 40, 45, 50

//PSEUDOCODIGO
// INICIO DEL ALGORITMO tablaMultiplicarArreglo
// Declarar variables cantidad, i, j, numero, limite
// Declarar arreglo numeros
// LEER cantidad
// Crear un ciclo para llenar el arreglo
// PARA i ← 0 HASTA cantidad - 1 HACER
    // LEER num
    // AGREGAR num A numeros
// FIN PARA
// LEER limite
// PARA i ← 0 HASTA longitud(numeros) - 1 HACER
    // numero ← numeros[i]
    // ESCRIBIR "Tabla del " + numero + " hasta " + limite + ":"
    // PARA j ← 1 HASTA limite HACER
        // producto ← numero * j
        // ESCRIBIR numero + " × " + j + " = " + producto
    // FIN PARA
// FIN PARA
// FIN DEL ALGORITMO


//JAVASCRIPT
function tablaMultiplicarArreglo() {
    let cantidad = parseInt(prompt("Ingrese la cantidad de números que quiere multiplicar:"));
    let numeros = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingrese el número ${i + 1}:`));
        numeros.push(num);
    }

    let limite = parseInt(prompt("¿Hasta qué número desea multiplicar?"));

    for (let i = 0; i < numeros.length; i++) {
        let numero = numeros[i];
        let resultados = "";
        for (let j = 1; j <= limite; j++) {
            resultados += `${numero} × ${j} = ${numero * j}\n`;
        }
        alert(`Tabla del ${numero} hasta ${limite}:\n\n${resultados}`);
    }
}

tablaMultiplicarArreglo();
