// Ejercicio 1: Contar caracteres de una palabra
//Contar caracteres de una frase publicitaria
//Entrada: "La tecnología avanza"
//Salida: "La frase tiene 19 caracteres."

// PSEUDOCODIGO
// INICIO
// ALGORITMO contarCaracteres
// FUNCION contarCaracteres()
//   DEFINIR frase COMO CADENA
//   DEFINIR c COMO ENTERO
//   ASIGNAR frase = LEER("Ingrese frase publicitaria:")
//   ASIGNAR c = 0
//   PARA i DESDE 0 HASTA longitud(frase) - 1 CON PASO 1 HACER
//     ASIGNAR c = c + 1
//   FIN_PARA
//   MOSTRAR("La frase tiene " + c + " caracteres.")
// FIN_FUNCION
// LLAMAR contarCaracteres()
// FIN


// JAVASCRIPT
function contarCaracteres() {
    let frase = prompt("Ingrese frase publicitaria:");
    let c = 0;
    for (let i = 0; i < frase.length; i++) {
        c++;
    }
    alert(`La frase tiene ${c} caracteres.`);
}
contarCaracteres();