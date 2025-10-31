const usuarios = [
  { nombre: "Cristian", edad: 25 },
  { nombre: "Ana", edad: 17 },
  { nombre: "Natalia", edad: 30 },
  { nombre: "Jessica", edad: 15 },
  { nombre: "Rodolfo", edad: 20 }
];
function filtrarUsuarios(usuarios, edadMinima) {
  const resultado = usuarios.filter(usuario => usuario.edad >= edadMinima);
  return resultado;
}
console.log(filtrarUsuarios(usuarios, 18));