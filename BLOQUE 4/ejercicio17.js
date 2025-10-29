// Ejercicio 17:  Contar números negativos en una lista
//Descripción:
//Dada una lista de números, contar cuántos son negativos.
//Entrada:
//numeros = [3, -5, 0, 7, -1, -8]
//Proceso:
//Usar un ciclo for para recorrer la lista.
//Contar los valores menores a 0.
//Salida esperada:
//Cantidad de números negativos: 3

// PSEUDOCODIGO
// INICIO
// Pedir cantidad de números n
// Crear arreglo numeros de tamaño n
// PARA i DESDE 0 HASTA n-1 HACER
//     Leer numeros[i]
// FIN PARA
// Inicializar contadorNegativos ← 0
// PARA i DESDE 0 HASTA n-1 HACER
//     SI numeros[i] < 0 ENTONCES
//         contadorNegativos ← contadorNegativos + 1
//     FIN SI
// FIN PARA
// Mostrar "Valores:", numeros
// Mostrar "Cantidad de negativos:", contadorNegativos
// FIN


// JAVASCRIPT
function contarNegativosArreglo() {
    let n = parseInt(prompt("Ingrese cuántos números desea ingresar:"));
    let numeros = [];
    for (let i = 0; i < n; i++) {
        numeros[i] = parseFloat(prompt(`Ingrese el número ${i + 1}:`));
    }

    let contadorNegativos = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] < 0) {
            contadorNegativos++;
        }
    }

    alert(`Valores: ${numeros.join(", ")}`);
    alert(`Cantidad de negativos: ${contadorNegativos}`);
}

contarNegativosArreglo();
