
// 1. Filtrar números pares de un array
// Dado un array de números, crea una función que devuelva solo los números pares.
function filtrarPares(arr) {
  return arr.filter(n => n % 2 === 0);
}
console.log(filtrarPares([1, 2, 3, 4, 5, 6, 7, 8])); // [2, 4, 6, 8]


// 2. Eliminar elementos duplicados
// Crea una función que reciba un array y elimine los elementos repetidos, devolviendo un array con valores únicos.
function eliminarDuplicados(arr) {
  return [...new Set(arr)];
}
console.log(eliminarDuplicados([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]


// 3. Ordenar un array de nombres alfabéticamente
// Recibe un array con nombres y devuélvelo ordenado de A-Z.
function ordenarNombres(arr) {
  return arr.slice().sort((a, b) => a.localeCompare(b));
}
console.log(ordenarNombres(["Carlos", "Ana", "Luis", "Beatriz"])); // ["Ana", "Beatriz", "Carlos", "Luis"]


// 4. Sumar todos los elementos de un array
// Dado un array de números, calcula la suma total de sus elementos.
function sumarElementos(arr) {
  return arr.reduce((acum, n) => acum + n, 0);
}
console.log(sumarElementos([1, 2, 3, 4, 5])); // 15


// 5. Buscar un elemento en un array
// Implementa una función que verifique si un nombre específico está presente en un array y devuelva su índice o -1 si no está.
function buscarElemento(arr, nombre) {
  return arr.indexOf(nombre);
}
console.log(buscarElemento(["Ana", "Luis", "Carlos"], "Luis"));   //  1
console.log(buscarElemento(["Ana", "Luis", "Carlos"], "Pedro"));  // -1
