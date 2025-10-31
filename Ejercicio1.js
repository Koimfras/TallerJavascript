
function calcularPropina(total,porcentaje) {
  return total + (total * porcentaje / 100);
}
let totalCuenta = 80;
let porcentajePropina = 10;
let montoFinal = calcularPropina(totalCuenta, porcentajePropina);
console.log(`El monto final a pagar es:$${montoFinal}`);