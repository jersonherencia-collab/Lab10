// PARTE 3 — Las dos llamadas a la API de la tienda. Las pruebas están en src/pruebas/P3-respuesta.test.jsx.
//
// Lo que hay que saber de fetch: SOLO lanza un error si la API no responde (apagada, sin red, CORS). Si responde
// con 400 o 401, fetch lo da por bueno: hay que mirar `respuesta.ok` (true solo con 200 a 299).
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
    headers: { "Content-Type": "application/json", Authorization: `Token ${llave}` },
    body: JSON.stringify(datos),
  });
  if (!respuesta.ok) {
    throw new ErrorApi(respuesta.status, await respuesta.json().catch(() => null));
  }
  return respuesta.json();
}
