//14.Mostrar la tabla de multiplicar de un número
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
function tablaMultiplicarHasta() {
    let numero = parseInt(prompt("Ingrese el número que quiera multiplicar:"));
    let limite = parseInt(prompt("¿Hasta qué número desea multiplicar?"));

    alert(`Tabla del ${numero} hasta ${limite}:`);

    for (let i = 1; i <= limite; i++) {
        alert(`${numero} × ${i} = ${numero * i}`);
    }
}

tablaMultiplicarHasta();
