function retirarDinero(saldo,monto) {
  if (monto <= saldo) {
    const nuevoSaldo = saldo - monto;
    return `Retiro exitoso. Tu nuevo saldo es: $${nuevoSaldo}`;
  } else {
    return "Fondos insuficientes.";
  }
}
const saldo = parseFloat(prompt("Ingresa tu saldo actual:"));
const monto = parseFloat(prompt("Ingresa el monto a retirar:"));
alert(retirarDinero(saldo, monto));