// Ejercicio 4: Comparar longitudes de dos cadenas
// Entrada: "Milagro" y "Guayaquil"
// Salida: "La palabra 'Guayaquil' tiene más letras."

// PSEUDOCODIGO
// Función compararLongitudes()
//   Escribir "Ingresa el nombre de la primera Ciudad:"
//   Leer ciudad1
//   Escribir "Ingresa el nombre de la segunda Ciudad:"
//   Leer ciudad2
//
//   Si longitud(ciudad1) > longitud(ciudad2) Entonces
//       Escribir "La palabra " + ciudad1 + " tiene más letras."
//   Sino Si longitud(ciudad1) < longitud(ciudad2) Entonces
//       Escribir "La palabra " + ciudad2 + " tiene más letras."
//   Sino
//       Escribir ciudad1 + " y " + ciudad2 + " tienen la misma cantidad de letras."
//   FinSi
// FinFunción
//
// Llamar compararLongitudes()


// JAVASCRIPT
function compararLongitudes() {
    let ciudad1 = prompt("Ingresa el nombre de la primera Ciudad:");
    let ciudad2 = prompt("Ingresa el nombre de la segunda Ciudad:");

    if (ciudad1.length > ciudad2.length) {
        alert(`La palabra ${ciudad1} tiene más letras.`);
    } else if (ciudad1.length < ciudad2.length) {
        alert(`La palabra ${ciudad2} tiene más letras.`);
    } else {
        alert(`${ciudad1} y ${ciudad2} tienen la misma cantidad de letras.`);
    }
}
compararLongitudes();