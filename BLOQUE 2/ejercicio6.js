// Ejercicio 6: Contar caracteres de varias frases publicitarias
// Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.
//Entrada:
//["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
//Salida:
//"La tecnología avanza" → 19 caracteres  

// PSEUDOCODIGO
// Función para contar caracteres de varias frases
// Pedir al usuario cuántas frases desea ingresar
// n ← convertir a número la entrada del usuario
// Crear un arreglo vacío para guardar las frases
// frases ← []
// Para i desde 0 hasta n - 1
    // Pedir al usuario que ingrese la frase i + 1
    // Guardar la frase en frases[i]
// Fin Para
// Para i desde 0 hasta longitud de frases - 1
    // Inicializar contador c ← 0
    // Para j desde 0 hasta longitud de frases[i] - 1
        // Incrementar c en 1
    // Fin Para
    // Mostrar mensaje: "La frase 'frases[i]' tiene c caracteres."
// Fin Para
// Llamar a la función contarCaracteres


// JAVASCRIPT
function contarCaracteres() {
    let n = parseInt(prompt("¿Cuántas frases desea ingresar?"));
    
    let frases = [];
    
    for (let i = 0; i < n; i++) {
        frases[i] = prompt(`Ingrese la frase ${i + 1}:`);
    }
    
    for (let i = 0; i < frases.length; i++) {
        let c = 0;
        for (let j = 0; j < frases[i].length; j++) {
            c++;
        }
        alert(`La frase "${frases[i]}" tiene ${c} caracteres.`);
    }
}
contarCaracteres();
