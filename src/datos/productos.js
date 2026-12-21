// Los diez productos de la tienda, tal como los devuelve GET /api/productos/ del laboratorio de la semana 8
// (mismos ids, mismos nombres, el precio como texto con dos decimales y SIN el costo, que es interno).
// La vitrina NO los importa: los pide a la API (la falsa de `npm run api`, o la de la semana 8). Este archivo
// es el contenido inicial de la API falsa y de las pruebas.
export const productos = [
  { id: 1, nombre: "Fanta 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "1.80", stock: 10, descripcion: "Gaseosa de naranja." },
  { id: 2, nombre: "Coca Cola 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "2.50", stock: 4, descripcion: "Gaseosa cola clásica." },
  { id: 3, nombre: "7up 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "1.70", stock: 0, descripcion: "Lima-limón, sin cafeína." },
  { id: 4, nombre: "Picaras", categoria: 2, categoria_nombre: "Galletas", precio: "1.00", stock: 12, descripcion: "Galleta con relleno de chocolate." },
  { id: 5, nombre: "Coronita Fresa", categoria: 2, categoria_nombre: "Galletas", precio: "0.70", stock: 3, descripcion: "Galleta con crema de fresa." },
  { id: 6, nombre: "Cheetos", categoria: 4, categoria_nombre: "Snacks", precio: "1.00", stock: 12, descripcion: "Snack de maíz con queso." },
  { id: 7, nombre: "Chizito", categoria: 4, categoria_nombre: "Snacks", precio: "1.00", stock: 2, descripcion: "Snack de maíz, el de siempre." },
  { id: 8, nombre: "Sublime", categoria: 1, categoria_nombre: "Chocolates", precio: "1.50", stock: 8, descripcion: "Chocolate con maní." },
  { id: 9, nombre: "Princesa", categoria: 1, categoria_nombre: "Chocolates", precio: "1.50", stock: 6, descripcion: "Chocolate con galleta." },
  { id: 10, nombre: "Triángulo", categoria: 1, categoria_nombre: "Chocolates", precio: "1.20", stock: 1, descripcion: "Chocolate relleno de maní." },
];

// Las categorías de la tienda (GET /api/categorias/ de la semana 8), para el desplegable del formulario.
export const categorias = [
  { id: 1, nombre: "Chocolates" },
  { id: 2, nombre: "Galletas" },
  { id: 3, nombre: "Gaseosas" },
  { id: 4, nombre: "Snacks" },
];
