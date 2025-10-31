function calcularPromedio(notas) {
  const listaNotas = notas.split(",").map(nota => parseFloat(nota.trim()));
  const suma = listaNotas.reduce((total,nota) => total + nota, 0);
  const promedio = suma / listaNotas.length;
  return promedio.toFixed(2);
}
console.log(calcularPromedio("4.5,3.8,5,4.2"));