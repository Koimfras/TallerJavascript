function convertirMoneda(monto,monedaDestino) {
  const tasaUSD = 0.00025; 
  const tasaEUR = 0.00023; 
  if (monedaDestino.toUpperCase() === "USD") {
    const resultado = monto * tasaUSD;
    return `💵 ${monto} COP equivalen a ${resultado.toFixed(2)} USD`;
  } else if (monedaDestino.toUpperCase() === "EUR") {
    const resultado = monto * tasaEUR;
    return `💶 ${monto} COP equivalen a ${resultado.toFixed(2)} EUR`;
  } else {
    return "Moneda no valida. Usa USD o EUR.";
  }
}
const monto = parseFloat(prompt("Ingresa el monto en pesos colombianos COP:"));
const monedaDestino = prompt("Ingresa la moneda a convertir USD o EUR:");

alert(convertirMoneda(monto, monedaDestino));