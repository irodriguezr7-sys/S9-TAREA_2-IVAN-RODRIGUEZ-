//18.Mostrar la tabla de multiplicar de un número
//Descripción:
//Dado un solo número, mostrar su tabla de multiplicar del 1 al 10.
//Entrada / Proceso:
//Ingresar el número.
//Usar un ciclo for desde 1 hasta 10.
//Mostrar el producto en cada iteración.
//Salida esperada:
//Ingrese un número: 4  
//Tabla del 4:
//4 × 1 = 4  
//4 × 2 = 8  
//4 × 3 = 12  
//…  
//4 × 10 = 40

//PSEUDOCODIGO
// INICIO DEL ALGORITMO tablaMultiplicarHasta
// Declarar variables numero, limite, i
// LEER numero
// LEER limite
// ESCRIBIR "Tabla del " + numero + " hasta " + limite + ":"

// PARA i ← 1 HASTA limite HACER
    // producto ← numero * i
    // ESCRIBIR numero + " × " + i + " = " + producto
// FIN PARA
// FIN DEL ALGORITMO


// JAVASCRIPT
function promedioMayoresMenoresArreglo() {
    let n = parseInt(prompt("Ingrese número de personas:"));
    let edades = [];
    for (let i = 0; i < n; i++) {
        edades[i] = parseInt(prompt(`Ingrese la edad de la persona ${i + 1}:`));
    }
    let sumaMayores = 0, contadorMayores = 0;
    let sumaMenores = 0, contadorMenores = 0;

    for (let i = 0; i < edades.length; i++) {
        if (edades[i] >= 18) {
            sumaMayores += edades[i];
            contadorMayores++;
        } else {
            sumaMenores += edades[i];
            contadorMenores++;
        }
    }
    let mensaje = `Edades: ${edades.join(", ")}\n`;

    if (contadorMayores > 0) {
        mensaje += `Promedio de mayores de edad: ${(sumaMayores / contadorMayores).toFixed(2)}\n`;
    } else {
        mensaje += "No hay mayores de edad.\n";
    }

    if (contadorMenores > 0) {
        mensaje += `Promedio de menores de edad: ${(sumaMenores / contadorMenores).toFixed(2)}`;
    } else {
        mensaje += "No hay menores de edad.";
    }
    alert(mensaje);
}
promedioMayoresMenoresArreglo();
