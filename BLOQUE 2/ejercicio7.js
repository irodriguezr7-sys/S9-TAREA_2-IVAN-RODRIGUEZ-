// Ejercicio 7: Contar apariciones de una vocal en cada título
//Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
//Entrada:
//["Programación avanzada", "Desarrollo web", "Análisis de datos"]
//vocal = 'a'
//Salida:
//"Programación avanzada" → 5 veces la 'a'  
//"Desarrollo web" → 1 vez la 'a'  
//"Análisis de datos" → 4 veces la 'a'

// PSEUDOCODIGO
// Función para contar cuántas veces aparece una vocal en varios títulos
// Pedir al usuario cuántos títulos desea ingresar
// n ← convertir a número la entrada del usuario
// Crear un arreglo vacío para guardar los títulos
// titulos ← []
// Para i desde 0 hasta n - 1
    // Pedir al usuario que ingrese el título número i + 1
    // Convertir el título a minúsculas
    // Guardar el título en titulos[i]
// Fin Para
// Pedir al usuario la vocal que desea contar (a, e, i, o, u)
// vocalBuscada ← convertir la entrada a minúscula
// Para i desde 0 hasta longitud de titulos - 1
    // contador ← 0
    // frase ← titulos[i]

    // Para j desde 0 hasta longitud de frase - 1
        // caracterActual ← carácter en la posición j de frase
        // Si caracterActual es igual a vocalBuscada Entonces
            // Incrementar contador en 1
        // Fin Si
    // Fin Para

    // Si contador es igual a 1 Entonces
        // Mostrar mensaje: "En la frase 'frase' → la vocal 'vocalBuscada' aparece 1 vez."
    // Sino
        // Mostrar mensaje: "En la frase 'frase' → la vocal 'vocalBuscada' aparece contador veces."
    // Fin Si
// Fin Para
// Llamar a la función contarVocalEnTitulos


// JAVASCRIPT
function contarVocalEnTitulos() {
    let n = parseInt(prompt("¿Cuántos títulos desea ingresar?"));

    let titulos = [];

    for (let i = 0; i < n; i++) {
        titulos[i] = prompt(`Ingrese el título ${i + 1}:`).toLowerCase();
    }

    let vocalBuscada = prompt("Ingrese la vocal que desea contar (a, e, i, o, u):").toLowerCase();

    for (let i = 0; i < titulos.length; i++) {
        let contador = 0;
        let frase = titulos[i];
        for (let j = 0; j < frase.length; j++) {
            let caracterActual = frase.charAt(j);
            if (caracterActual === vocalBuscada) {
                contador++;
            }
        }
        if (contador === 1) {
            alert(`En la frase "${frase}" → La vocal '${vocalBuscada}' aparece ${contador} vez.`);
        } else {
            alert(`En la frase "${frase}" → La vocal '${vocalBuscada}' aparece ${contador} veces.`);
        }
    }
}
contarVocalEnTitulos();