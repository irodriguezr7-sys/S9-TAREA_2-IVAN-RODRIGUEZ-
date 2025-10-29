// Ejercicio 8: 3. Invertir los nombres de varios productos
//Dado un arreglo con nombres de productos, mostrar cada uno invertido.
//Entrada:
//["Laptop", "Celular", "Tablet"]
//Salida:
//"Laptop" → "potpaL"  
//"Celular" → "raluleC"  
//"Tablet" → "telbaT"

// PSEUDOCODIGO
// Función para invertir nombres de productos
// Pedir al usuario cuántos productos desea ingresar
// n ← convertir a número la entrada del usuario

// Crear un arreglo vacío para guardar los productos
// productos ← []

// Para i desde 0 hasta n - 1
    // Pedir al usuario que ingrese el nombre del producto i + 1
    // Guardar el producto en productos[i]
// Fin Para

// Para i desde 0 hasta longitud de productos - 1
    // texto ← productos[i]
    // textoInvertido ← cadena vacía
    // Para j desde longitud de texto - 1 hasta 0, disminuyendo de 1 en 1
        // textoInvertido ← textoInvertido + texto[j]
    // Fin Para
    // Mostrar mensaje: "texto → invertido es textoInvertido"
// Fin Para

// Llamar a la función invertirProductos


// JAVASCRIPT
function invertirNombreProductos() {
    let n = parseInt(prompt("¿Cuántos productos desea ingresar?"));

    let productos = [];

    for (let i = 0; i < n; i++) {
        productos[i] = prompt(`Ingrese el nombre del producto ${i + 1}:`);
    }

    for (let i = 0; i < productos.length; i++) {
        let texto = productos[i];
        let textoInvertido = "";

        for (let j = texto.length - 1; j >= 0; j--) {
            textoInvertido += texto[j];
        }

        alert(`"${texto}" → invertido es "${textoInvertido}"`);
    }
}
invertirNombreProductos();

