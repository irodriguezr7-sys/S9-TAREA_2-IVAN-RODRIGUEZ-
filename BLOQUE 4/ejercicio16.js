//Ejercicio 16: Promedio de calificaciones mayores a 70
//Descripción:
//Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
//Entrada:
//calificaciones = [65, 80, 90, 50, 75]
//Proceso:
//Recorrer la lista con un ciclo for.
//Sumar y contar solo las calificaciones ≥ 70.
//Calcular el promedio correspondiente.
//Salida esperada:
//Promedio de calificaciones ≥ 70: 81.67

//PSEUDOCODIGO
// INICIO
// Pedir cantidad de calificaciones n
// Crear arreglo calificaciones de tamaño n
// PARA i DESDE 0 HASTA n-1 HACER
//     Leer calificaciones[i]
// FIN PARA
// Inicializar suma ← 0, contador ← 0
// PARA i DESDE 0 HASTA n-1 HACER
//     SI calificaciones[i] ≥ 70 ENTONCES
//         suma ← suma + calificaciones[i]
//         contador ← contador + 1
//     FIN SI
// FIN PARA
// Mostrar "Ingrese número de calificaciones:", n
// Mostrar "Notas:", calificaciones
// SI contador > 0 ENTONCES
//     promedio ← suma / contador
//     Mostrar "Promedio de notas ≥ 70:", promedio
// SINO
//     Mostrar "No hay calificaciones mayores o iguales a 70."
// FIN SI
// FIN


//JAVASCRIPT
function promedioMayoresA70Arreglo() {
    let n = parseInt(prompt("Ingrese número de calificaciones:"));
    let calificaciones = [];

    for (let i = 0; i < n; i++) {
        calificaciones[i] = parseFloat(prompt(`Ingrese la calificación ${i + 1}:`));
    }

    let suma = 0;
    let contador = 0;

    for (let i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i] >= 70) {
            suma += calificaciones[i];
            contador++;
        }
    }

    let mensaje = `Numero de calificaciones ingresadas: ${n}\nLas Notas son: ${calificaciones.join(", ")}\n`;

    if (contador > 0) {
        let promedio = (suma / contador).toFixed(2);
        mensaje += `Promedio de notas ≥ 70: ${promedio}`;
    } else {
        mensaje += "No hay calificaciones mayores o iguales a 70.";
    }

    alert(mensaje);
}
promedioMayoresA70Arreglo();