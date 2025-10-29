// Ejercicio 13: 3. Promedio de edades: mayores vs menores de edad
//Descripción:
//Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
//Entrada / Proceso:
//Ingresar el número de personas n.
//Leer las edades una por una con un ciclo.
//Mantener contadores y acumuladores separados para mayores y menores.
//Calcular los promedios respectivos.
//Salida esperada:
//Ingrese número de personas: 5  
//Edades: 17, 20, 35, 15, 18  
//Promedio de mayores de edad: 24.33  
//Promedio de menores de edad: 16.00

// PSEUDOCODIGO 
// INICIO DEL ALGORITMO promedioMayoresMenores
// Declarar variables n, i, edad, sumaMayores, sumaMenores, contadorMayores, contadorMenores, edadesStr
// sumaMayores ← 0
// sumaMenores ← 0
// contadorMayores ← 0
// contadorMenores ← 0
// edadesStr ← ""
 // Pedir al usuario el número de personas
// LEER n
// PARA i ← 0 HASTA n - 1 HACER
    // Pedir la edad de la persona i + 1
    // LEER edad
    // Agregar la edad a la cadena edadesStr
    // edadesStr ← edadesStr + edad
    // SI i < n - 1 ENTONCES
        // edadesStr ← edadesStr + ", "
    // FIN SI
    // Verificar si es mayor de edad
    // SI edad >= 18 ENTONCES
        // sumaMayores ← sumaMayores + edad
        // contadorMayores ← contadorMayores + 1
    // SINO
        // sumaMenores ← sumaMenores + edad
        // contadorMenores ← contadorMenores + 1
    // FIN SI
// FIN PARA
// Mostrar todas las edades
// ESCRIBIR "Edades: " + edadesStr

// Calcular y mostrar promedio de mayores de edad
// SI contadorMayores > 0 ENTONCES
    // promedioMayores ← sumaMayores / contadorMayores
    // ESCRIBIR "Promedio de mayores de edad: " + promedioMayores (con 2 decimales)
// SINO
    // ESCRIBIR "No hay mayores de edad."
// FIN SI
// Calcular y mostrar promedio de menores de edad
// SI contadorMenores > 0 ENTONCES
    // promedioMenores ← sumaMenores / contadorMenores
    // ESCRIBIR "Promedio de menores de edad: " + promedioMenores (con 2 decimales)
// SINO
    // ESCRIBIR "No hay menores de edad."
// FIN SI
// FIN DEL ALGORITMO



// JAVASCRIPT
function promedioMayoresMenores() {
  
    let n = parseInt(prompt("Ingrese número de personas:"));
    let sumaMayores = 0;
    let sumaMenores = 0;
    let contadorMayores = 0;
    let contadorMenores = 0;
    let edadesMostrar = ""; 

    for (let i = 0; i < n; i++) {
        let edad = parseInt(prompt(`Ingrese la edad de la persona ${i + 1}:`));
        
        edadesMostrar += edad;
        if (i < n - 1) edadesMostrar += ", ";
        if (edad >= 18) {
            sumaMayores += edad;
            contadorMayores++;
        } else {
            sumaMenores += edad;
            contadorMenores++;
        }
    }
    alert(`Edades: ${edadesMostrar}`);
    if (contadorMayores > 0) {
        alert(`Promedio de mayores de edad: ${(sumaMayores / contadorMayores).toFixed(2)}`);
    } else {
        alert("No hay mayores de edad.");
    }

    if (contadorMenores > 0) {
        alert(`Promedio de menores de edad: ${(sumaMenores / contadorMenores).toFixed(2)}`);
    } else {
        alert("No hay menores de edad.");
    }
}

promedioMayoresMenores();
