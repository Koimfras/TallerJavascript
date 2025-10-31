
function validarContraseña(contraseña) {
  const tieneLongitud = contraseña.length >= 8;
  const tieneNumero = /\d/.test(contraseña);
  const tieneMayuscula = /[A-Z]/.test(contraseña);

  return tieneLongitud & tieneNumero & tieneMayuscula;
}

console.log(validarContraseña("Hola1234")); 
console.log(validarContraseña("hola1234")); 
console.log(validarContraseña("Hola"));     
