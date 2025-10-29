// Ejercicio 3: Invertir un texto

// PSEUDOCODIGO
// Definir texto Como Cadena
// Definir textoInvertido Como Cadena
// textoInvertido = ""
// Para i Desde Longitud(texto) Hasta 1 Paso -1 Hacer
//     textoInvertido = textoInvertido + Subcadena(texto, i, i)
// FinPara
// Escribir("El texto invertido es: " + textoInvertido)
//FinAlgoritmo


// JAVASCRIPT
function invertirTexto() {
    let texto = prompt("Ingrese el nombre de un producto:");
    let textoInvertido = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        textoInvertido += texto[i];
    }

    alert(`El texto invertido es: ${textoInvertido}`);
}
invertirTexto();
