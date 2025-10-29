// Ejercicio 5: Iniciales de un nombre completo
// Entrada: "Director General Académico"
// Salida: "D.G.A."

// PSEUDOCODIGO
// Función para obtener las iniciales de un cargo profesional
// Pedir al usuario que ingrese su cargo profesional y convertirlo a mayúsculas
// nombreCompleto ← entrada del usuario en mayúsculas
// iniciales ← cadena vacía
// Agregar la primera letra como inicial
// iniciales ← iniciales + primer carácter de nombreCompleto + "."
// Para i desde 0 hasta longitud de nombreCompleto - 1
    // Si nombreCompleto[i] es un espacio Y
        // nombreCompleto[i + 1] no es un espacio Y
        // nombreCompleto[i + 1] no es indefinido Entonces
            // iniciales ← iniciales + nombreCompleto[i + 1] en mayúscula + "."
        // Fin Si
// Fin Para
// Mostrar mensaje: "Las iniciales de su cargo profesional son: " + iniciales
// Llamar a la función obtenerIniciales


// JAVASCRIPT
function obtenerIniciales() {
    let nombreCompleto = prompt("Ingrese su cargo profesional:").toUpperCase();
    let iniciales = "";

    iniciales += nombreCompleto[0] + ".";

    for (let i = 0; i < nombreCompleto.length; i++) {
        if (nombreCompleto[i] === " " && nombreCompleto[i + 1] !== " " && nombreCompleto[i + 1] !== undefined) {
            iniciales += nombreCompleto[i + 1].toUpperCase() + ".";
        }
    }

    alert(`Las iniciales de su cargo profesional son: ${iniciales}`);
}
obtenerIniciales();
