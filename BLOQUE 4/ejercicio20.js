//Ejercicio 20: 5. Promedio de números pares e impares
//Descripción:
//Dada una lista de números, calcular el promedio de los pares y de los impares.
//Entrada:
//numeros = [2, 5, 8, 9, 4, 7]
//Proceso:
//Recorrer el arreglo con un ciclo for.
//Sumar y contar pares e impares por separado.
//Calcular los promedios respectivos.
//Salida esperada:
//Promedio de pares: 4.67
//Promedio de impares: 7.00

//PSEUDOCODIGO
// INICIO
// Pedir cantidad de números n
// Crear arreglo numeros de tamaño n
// PARA i DESDE 0 HASTA n-1 HACER
//     Leer numeros[i]
// FIN PARA
// Inicializar sumaPares, contPares, sumaImpares, contImpares ← 0
// PARA i DESDE 0 HASTA n-1 HACER
//     SI numeros[i] % 2 == 0 ENTONCES
//         sumaPares ← sumaPares + numeros[i]
//         contPares ← contPares + 1
//     SINO
//         sumaImpares ← sumaImpares + numeros[i]
//         contImpares ← contImpares + 1
//     FIN SI
// FIN PARA
// SI contPares > 0 ENTONCES
//     promPares ← sumaPares / contPares
// SINO
//     promPares ← 0
// FIN SI
// SI contImpares > 0 ENTONCES
//     promImpares ← sumaImpares / contImpares
// SINO
//     promImpares ← 0
// FIN SI
// Mostrar "Ingrese cantidad de números:", n
// Mostrar "Valores:", numeros
// Mostrar "Promedio de pares:", promPares
// Mostrar "Promedio de impares:", promImpares
// FIN


// JAVASCRIPT
function promedioParesImparesArreglo() {
    let n = parseInt(prompt("Ingrese la cantidad de numeros que quiera promediar:"));
    let numeros = [];

    for (let i = 0; i < n; i++) {
        numeros[i] = parseFloat(prompt(`Ingrese el número ${i + 1}:`));
    }
    let sumaPares = 0, contPares = 0;
    let sumaImpares = 0, contImpares = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            sumaPares += numeros[i];
            contPares++;
        } else {
            sumaImpares += numeros[i];
            contImpares++;
        }
    }
    let promPares, promImpares;
    if (contPares > 0) {
        promPares = (sumaPares / contPares).toFixed(2);
    } else {
        promPares = 0;
    }

    if (contImpares > 0) {
        promImpares = (sumaImpares / contImpares).toFixed(2);
    } else {
        promImpares = 0;
    }
    alert(
        `Ingrese cantidad de números: ${n}\n` +
        `Valores: ${numeros.join(", ")}\n` +
        `Promedio de pares: ${promPares}\n` +
        `Promedio de impares: ${promImpares}`
    );
}
promedioParesImparesArreglo();
