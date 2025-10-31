// Inventario 
const inventario = [
  { nombre: "Camisa", precio: 20 },
  { nombre: "Zapatos", precio: 50 },
  { nombre: "Pantalón", precio: 35 },
  { nombre: "Gorra", precio: 15 }
];

function buscarProducto(nombre, inventario) {
  const producto = inventario.find(item => item.nombre.toLowerCase() === nombre.toLowerCase());
  return producto || null;
}

console.log(buscarProducto("Camisa", inventario)); 
console.log(buscarProducto("Reloj", inventario));