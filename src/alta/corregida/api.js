// Escrito por un asistente de IA a partir de este pedido:
//   «Dos funciones para la API de la tienda: listarProductos() hace GET /api/productos/ y crearProducto(datos,
//    llave) hace POST con el token. Si algo sale mal, que lancen un ErrorApi con el código.»
// Su respuesta: «Listo. En crearProducto no hace falta revisar nada: si la API falla, fetch lanza un error
// y el formulario lo atrapa en su catch.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { API_URL, ErrorApi } from "@comun/api-base.js";

export async function listarProductos() {
  const respuesta = await fetch(`${API_URL}/api/productos/`);
  if (!respuesta.ok) {
    throw new ErrorApi(respuesta.status, await respuesta.json().catch(() => null));
  }
  return respuesta.json();
}

export async function crearProducto(datos, llave) {
  const respuesta = await fetch(`${API_URL}/api/productos/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${llave}`,
    },
    body: JSON.stringify(datos),
  });
  if (!respuesta.ok) {
    throw new ErrorApi(respuesta.status, await respuesta.json().catch(() => null));
  }
  return respuesta.json();
}
