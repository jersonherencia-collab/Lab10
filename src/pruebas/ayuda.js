// Utilidades de las pruebas. NO editen las pruebas: son el oráculo del laboratorio.
import { format } from "node:util";
import { vi } from "vitest";
import { crearTienda, LLAVE_DE_PRUEBA } from "../api-falsa/tienda.js";

export const version = import.meta.env.ALTA_VERSION;
export const LLAVE = LLAVE_DE_PRUEBA;

// Espía console.error para leer los avisos que React imprime en desarrollo (una lista sin key, etc.).
export function vigilarConsola() {
  const espia = vi.spyOn(console, "error").mockImplementation(() => {});
  return () => espia.mock.calls.map((args) => format(...args).split("\n")[0]);
}

export const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

function respuesta(status, cuerpo) {
  return new Response(cuerpo === null ? null : JSON.stringify(cuerpo), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// Reemplaza fetch por la API falsa de la tienda (la misma de `npm run api`), sin red.
//   caida: true             fetch lanza TypeError, como cuando la API está apagada
//   listaRota: true         GET /api/productos/ responde 500
//   altaEnEspera: true      el POST no responde hasta que la prueba llame a soltarAlta()
// Devuelve las peticiones que recibió, para contar cuántas veces se pidió la lista o se dio de alta.
export function instalarApiFalsa({ caida = false, listaRota = false, altaEnEspera = false } = {}) {
  const tienda = crearTienda();
  const peticiones = [];
  const pendientes = [];

  const fetchFalso = vi.fn(async (url, opciones = {}) => {
    const metodo = String(opciones.method ?? "GET").toUpperCase();
    const ruta = new URL(String(url), "http://localhost").pathname;
    const cabeceras = new Headers(opciones.headers ?? {});
    const peticion = { metodo, ruta, cabeceras, cuerpo: opciones.body };
    peticiones.push(peticion);
    if (caida) throw new TypeError("Failed to fetch");
    if (ruta !== "/api/productos/") return respuesta(404, { detail: "No encontrado." });
    if (metodo === "GET") {
      if (listaRota) return respuesta(500, { detail: "Error interno del servidor." });
      const { status, cuerpo } = tienda.listar();
      return respuesta(status, cuerpo);
    }
    if (metodo === "POST") {
      if (altaEnEspera) await new Promise((soltar) => pendientes.push(soltar));
      let datos = null;
      try {
        datos = JSON.parse(opciones.body ?? "{}");
      } catch {
        return respuesta(400, { detail: "JSON mal formado." });
      }
      const { status, cuerpo } = tienda.crear(datos, cabeceras.get("Authorization"));
      return respuesta(status, cuerpo);
    }
    return respuesta(405, { detail: "Método no permitido." });
  });

  vi.stubGlobal("fetch", fetchFalso);
  return {
    peticiones,
    listas: () => peticiones.filter((p) => p.metodo === "GET").length,
    altas: () => peticiones.filter((p) => p.metodo === "POST"),
    soltarAlta: () => pendientes.splice(0).forEach((soltar) => soltar()),
  };
}
