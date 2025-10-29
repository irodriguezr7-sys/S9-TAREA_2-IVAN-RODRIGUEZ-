// Ejercicio 2: Contar apariciones de una letra específica
//Entrada: "Programación avanzada"
//Salida: "La vocal 'a' aparece 5 veces."

// PSEUDOCODIGO
// Algoritmo ContarLetra
//Definir palabra, letra Como Cadena
//Definir contador, i Como Entero
//Escribir "Ingresa una palabra:"
//Leer palabra
//Escribir "Ingresa la letra que deseas contar:"
//Leer letra
//palabra <- (palabra)
//letra <- (letra)
//contador <- 0
//Para i <- 1 Hasta Longitud(palabra) Hacer
//Si Subcadena(palabra, i, i) = letra Entonces
//contador <- contador + 1
//FinSi
//FinPara
//Escribir "La letra '", letra, "' aparece ", contador, " veces en la palabra."
//FinAlgoritm


// JAVASCRIPT
function contarVocalEnFrase() {

    let frase = prompt("Ingrese la palabra o frase:").toLowerCase();
    let vocalBuscada = prompt("Ingrese la vocal que desea contar (a, e, i, o, u):").toLowerCase();
    let contador = 0;
    for (let i = 0; i < frase.length; i++) {
        let caracterActual = frase.charAt(i);
        if (caracterActual === vocalBuscada) {
            contador++;
        }
    }
    alert(`La vocal '${vocalBuscada}' aparece ${contador} veces en la frase.`);
}
contarVocalEnFrase();