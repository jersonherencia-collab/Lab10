// PARTE 3 — Las dos llamadas a la API de la tienda. Las pruebas están en src/pruebas/P3-respuesta.test.jsx.
//
// Lo que hay que saber de fetch: SOLO lanza un error si la API no responde (apagada, sin red, CORS). Si responde
// con 400 o 401, fetch lo da por bueno: hay que mirar `respuesta.ok` (true solo con 200 a 299).
import { API_URL, ErrorApi } from "@comun/api-base.js";

export async function listarProductos() {
  const respuesta = await fetch(`${API_URL}/api/productos/`);
  // TODO 12. Si la respuesta no es ok, lanzar new ErrorApi(respuesta.status, cuerpo), donde cuerpo es el JSON
  //          que mandó la API (o null si no mandó JSON). Si es ok, devolver la lista.
  return respuesta.json();
}

export async function crearProducto(datos, llave) {
  // TODO 13. POST a `${API_URL}/api/productos/` con:
  //            - la cabecera "Content-Type": "application/json"
  //            - la cabecera Authorization: `Token ${llave}` (la llave de la semana 8)
  //            - el cuerpo: JSON.stringify(datos)
  //          Si la respuesta no es ok, lanzar ErrorApi con el código y el JSON del error (el 400 de DRF trae
  //          {"campo": ["mensaje"]}). Si es ok, devolver el producto creado, que ya trae el id que le dio la API.
  throw new Error("crearProducto: todavía no está hecho (TODO 13)");
}
