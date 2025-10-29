// Ejercicio 12: 2. Contar cuántos números negativos se ingresan
//Descripción:
//Ingresar n números y contar cuántos son negativos.
//Entrada / Proceso:
//Leer n.
//Usar un ciclo for o while para pedir los números.
//Contar los valores menores a 0.
//Salida esperada:
//Ingrese cuántos números desea ingresar: 6  
//Valores: 3, -5, 0, 7, -1, -8  
//Cantidad de negativos: 3

// PSEUDOCODIGO
// INICIO DEL ALGORITMO contarNegativos
// Declarar variables n, i, num, contadorNegativos, valores
// contadorNegativos ← 0
// valores ← cadena vacía
// Pedir al usuario cuántos números desea ingresar
// LEER n
// Repetir desde i = 0 hasta i < n
// PARA i ← 0 HASTA n - 1 HACER
    // Pedir al usuario que ingrese el número i + 1
    // LEER num
    // Agregar el número a la cadena valores para mostrar después
    // valores ← valores + num
    // Si i < n - 1 Entonces
        // valores ← valores + ", "
    // FIN SI
    // Verificar si el número es negativo
    // SI num < 0 ENTONCES
        // contadorNegativos ← contadorNegativos + 1
    // FIN SI
// FIN PARA
// Mostrar los valores ingresados
// ESCRIBIR "Valores: " + valores
// Mostrar la cantidad de números negativos
// ESCRIBIR "Cantidad de negativos: " + contadorNegativos
// FIN DEL ALGORITMO



// JAVASCRIPT
function contarNegativos() {
    let n = parseInt(prompt("Ingrese cuántos números desea ingresar:"));

    let contadorNegativos = 0;
    let valores = "";

    for (let i = 0; i < n; i++) {
        let num = parseFloat(prompt(`Ingrese el número ${i + 1}:`));

        valores += num;
        if (i < n - 1) valores += ", ";

        if (num < 0) {
            contadorNegativos++;
        }
    }
    alert(`Valores: ${valores}`);

    alert(`Cantidad de negativos: ${contadorNegativos}`);
}
contarNegativos();
