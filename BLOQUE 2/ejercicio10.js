// Ejercicio 10: 5. Obtener iniciales de varios cargos profesionales
//Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
//Entrada:
//["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
//Salida:
//"Director General Académico" → D.G.A.  
//"Jefe de Laboratorio" → J.D.L.  
//"Asistente Administrativo" → A.A.

// PSEUDOCODIGO
// INICIO DEL ALGORITMO obtenerInicialesCargos
// Declarar variable n para la cantidad de cargos
// Solicitar al usuario cuántos cargos desea ingresar
// LEER n
// Crear un arreglo vacío llamado cargos
// cargos ← []
// Repetir desde i = 0 hasta n - 1
// PARA i ← 0 HASTA n-1 HACER
    // Pedir al usuario que ingrese el cargo profesional número i + 1
    // LEER cargo
    // Convertir el cargo a mayúsculas
    // cargo ← MAYUSCULA(cargo)
    // Guardar el cargo en el arreglo cargos
    // cargos[i] ← cargo
// FIN PARA
// Recorrer cada cargo del arreglo
// PARA i ← 0 HASTA longitud(cargos) - 1 HACER
    // nombreCompleto ← cargos[i]
    // iniciales ← cadena vacía
    // Agregar la primera letra del cargo seguida de un punto
    // iniciales ← iniciales + nombreCompleto[0] + "."
    // Recorrer cada carácter del cargo
    // PARA j ← 0 HASTA longitud(nombreCompleto) - 1 HACER
        // Si el carácter actual es un espacio
        // Y el siguiente carácter no es un espacio
        // Y el siguiente carácter existe (no es indefinido)
        // SI nombreCompleto[j] = " " Y nombreCompleto[j + 1] ≠ " " Y nombreCompleto[j + 1] ≠ indefinido ENTONCES
            // Agregar la siguiente letra en mayúscula y un punto
            // iniciales ← iniciales + MAYUSCULA(nombreCompleto[j + 1]) + "."
        // FIN SI
    // FIN PARA

    // Mostrar las iniciales del cargo actual
    // ESCRIBIR "Las iniciales del cargo '" + nombreCompleto + "' son: " + iniciales
// FIN PARA
// FIN DEL ALGORITMO


// JAVASCRIPT
function obtenerInicialesCargos() {
    let n = parseInt(prompt("¿Cuántos cargos profesionales desea ingresar?"));
    let cargos = [];

    for (let i = 0; i < n; i++) {
        cargos[i] = prompt(`Ingrese el cargo profesional ${i + 1}:`).toUpperCase();
    }

    for (let i = 0; i < cargos.length; i++) {
        let nombreCompleto = cargos[i];
        let iniciales = "";

        iniciales += nombreCompleto[0] + ".";

        for (let j = 0; j < nombreCompleto.length; j++) {
            if (nombreCompleto[j] === " " && nombreCompleto[j + 1] !== " " && nombreCompleto[j + 1] !== undefined) {
                iniciales += nombreCompleto[j + 1].toUpperCase() + ".";
            }
        }

        alert(`Las iniciales del cargo "${nombreCompleto}" son: ${iniciales}`);
    }
}
obtenerInicialesCargos();
