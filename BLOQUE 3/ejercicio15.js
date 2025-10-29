//Ejercicio 15: Promedio de números pares e impares
//Descripción:
//Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.
//Entrada / Proceso:
//Ingresar n.
//Leer cada número dentro de un ciclo for.
//Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0).
//Calcular los promedios respectivos.
//Salida esperada:
//Ingrese cantidad de números: 6  
//Valores: 2, 5, 8, 9, 4, 7  
//Promedio de pares: 4.67  
//Promedio de impares: 7.00

//PSEUDOCODIGO
// INICIO
// Pedir cantidad de números n
// Inicializar sumaPares, contPares, sumaImpares, contImpares ← 0
// Inicializar cadena valores ← ""
// PARA i DESDE 1 HASTA n HACER
//     Leer número
//     Concatenar número a valores
//     SI i < n ENTONCES concatenar ", " a valores
//     SI número % 2 == 0 ENTONCES
//         sumaPares ← sumaPares + número
//         contPares ← contPares + 1
//     SINO
//         sumaImpares ← sumaImpares + número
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
// Mostrar "Valores:", valores
// Mostrar "Promedio de pares:", promPares
// Mostrar "Promedio de impares:", promImpares
// FIN


//JAVASCRIPT
function promedioParesImpares() {
    let n = parseInt(prompt("Ingrese cantidad de números:"));

    let sumaPares = 0, contPares = 0;
    let sumaImpares = 0, contImpares = 0;
    let valores = "";

    for (let i = 1; i <= n; i++) {
        let num = parseFloat(prompt(`Ingrese el número ${i}:`));
        valores += num;
        if (i < n) valores += ", ";

        if (num % 2 === 0) {
            sumaPares += num;
            contPares++;
        } else {
            sumaImpares += num;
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
        `Valores: ${valores}\n` +
        `Promedio de pares: ${promPares}\n` +
        `Promedio de impares: ${promImpares}`
    );
}
promedioParesImpares();
