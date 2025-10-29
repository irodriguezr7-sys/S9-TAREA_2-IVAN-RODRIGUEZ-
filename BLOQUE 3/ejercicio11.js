// Ejercicio 11:1. Promedio de calificaciones mayores a 70
//Descripción:
//Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
//Entrada / Proceso:
//Ingresar la cantidad de calificaciones n.
//Leer n notas dentro de un ciclo for.
//Acumular y contar solo las notas ≥ 70.
//Calcular el promedio correspondiente.
//Salida esperada:
//Ingrese número de calificaciones: 5  
//Notas: 65, 80, 90, 50, 75  
//Promedio de notas ≥ 70: 81.67

// PSEUDOCODIGO
// INICIO DEL ALGORITMO promedioMayoresA70

// Declarar variables n, i, contador, suma, promedio
// Declarar arreglo calificaciones

// Pedir al usuario cuántas calificaciones desea ingresar
// LEER n

// Crear arreglo vacío para calificaciones
// calificaciones ← []

// Repetir desde i = 0 hasta n - 1
// PARA i ← 0 HASTA n - 1 HACER
    // Pedir al usuario la calificación i + 1
    // LEER calificacion
    // Convertir a número real y agregar al arreglo
    // calificaciones[i] ← calificacion
// FIN PARA
// Mostrar todas las calificaciones ingresadas
// ESCRIBIR "Notas: " + unir calificaciones con ", "
// Inicializar suma y contador de calificaciones ≥ 70
// suma ← 0
// contador ← 0
// Recorrer el arreglo de calificaciones
// PARA i ← 0 HASTA longitud(calificaciones) - 1 HACER
    // SI calificaciones[i] >= 70 ENTONCES
        // suma ← suma + calificaciones[i]
        // contador ← contador + 1
    // FIN SI
// FIN PARA
// Verificar si hay calificaciones ≥ 70
// SI contador > 0 ENTONCES
    // promedio ← suma / contador
    // ESCRIBIR "Promedio de notas ≥ 70: " + promedio (con 2 decimales)
    // Sino
// SINO
    // ESCRIBIR "No hay calificaciones mayores o iguales a 70."
// FIN SI
// FIN DEL ALGORITMO


// JAVASCRIPT
function promedioMayoresA70() {
    let n = parseInt(prompt("Ingrese número de calificaciones:"));
    let calificaciones = [];
    for (let i = 0; i < n; i++) {
        calificaciones.push(parseFloat(prompt(`Ingrese la calificación ${i + 1}:`)));
    }
    alert(`Notas: ${calificaciones.join(", ")}`);

    let suma = 0;
    let contador = 0;
    for (let i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i] >= 70) {
            suma += calificaciones[i];
            contador++;
        }
    }
    if (contador > 0) {
        let promedio = suma / contador;
        alert(`Promedio de notas ≥ 70: ${promedio.toFixed(2)}`);
    } else {
        alert("No hay calificaciones mayores o iguales a 70.");
    }
}
promedioMayoresA70();

