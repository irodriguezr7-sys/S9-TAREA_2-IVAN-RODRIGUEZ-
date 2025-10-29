// Ejercicio 9: Comparar longitudes de nombres de ciudades
//Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
//Entrada:
//["Milagro", "Guayaquil", "Quito", "Cuenca"]
//Salida:
//"La ciudad con más letras es 'Guayaquil' (9 letras)."

// PSEUDOCODIGO
// INICIO DEL ALGORITMO compararLongitudesCiudades
// Declarar variable n para guardar la cantidad de ciudades
// Solicitar al usuario cuántas ciudades desea ingresar
// LEER n
// Crear un arreglo vacío llamado ciudades
// ciudades ← []
// Repetir desde i = 0 hasta i < n
// PARA i ← 0 HASTA n-1 HACER
    // Pedir al usuario el nombre de la ciudad i + 1
    // LEER ciudad
    // Guardar el nombre en el arreglo ciudades
    // ciudades[i] ← ciudad
// FIN PARA
// Tomar la primera ciudad como la más larga inicialmente
// ciudadMasLarga ← ciudades[0]
// Recorrer el arreglo desde la segunda ciudad (índice 1)
// PARA i ← 1 HASTA longitud(ciudades) - 1 HACER
    // Si la longitud de la ciudad actual es mayor que la más larga
    // SI longitud(ciudades[i]) > longitud(ciudadMasLarga) ENTONCES
        // Actualizar ciudadMasLarga
        // ciudadMasLarga ← ciudades[i]
    // FIN SI
// FIN PARA
// Mostrar la ciudad con más letras
// ESCRIBIR "La ciudad con más letras es: " + ciudadMasLarga
// FIN DEL ALGORITMO


// JAVASCRIPT
function compararLongitudesCiudades() {
    let n = parseInt(prompt("¿Cuántas ciudades desea ingresar?"));

    let ciudades = [];

    for (let i = 0; i < n; i++) {
        ciudades[i] = prompt(`Ingrese el nombre de la ciudad ${i + 1}:`);
    }

    let ciudadMasLarga = ciudades[0];

    for (let i = 1; i < ciudades.length; i++) {
        if (ciudades[i].length > ciudadMasLarga.length) {
            ciudadMasLarga = ciudades[i];
        }
    }

    alert(`La ciudad con más letras es: "${ciudadMasLarga}" con ${ciudadMasLarga.length} letras.`);
}

compararLongitudesCiudades();
