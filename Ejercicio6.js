function contarPalabras(texto) {
  const palabras = texto.trim().split(/\s+/);
  if (texto.trim() === "") {
    return 0;
  }
  return palabras.length;
}
console.log(contarPalabras("Hola mundo desde JavaScript")); 
console.log(contarPalabras(" Este es un ejemplo de texto "));
console.log(contarPalabras(""));