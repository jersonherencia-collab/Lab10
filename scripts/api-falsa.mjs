// La API falsa de la tienda en http://localhost:8008, para trabajar sin levantar el Django de la semana 8.
//   npm run api
// Responde como la API de la semana 8: GET /api/productos/ (público) y POST /api/productos/ (con token).
// Imprime cada petición que recibe: así se ve en la terminal si la vitrina pide la lista una vez o mil.
// Los datos viven en memoria: al detenerla (Ctrl+C) y volver a arrancarla, vuelven los diez productos.
import http from "node:http";
import { crearTienda, LLAVE_DE_PRUEBA } from "../src/api-falsa/tienda.js";

const PUERTO = Number(process.env.PUERTO ?? 8008);
// Solo la página de Vite puede llamarla desde el navegador: es el CORS_ALLOWED_ORIGINS de django-cors-headers.
// Vite usa el puerto 5173 y, si está ocupado, el 5174, 5175...: se aceptan del 5173 al 5179.
const esOrigenPermitido = (origen) => /^http:\/\/(localhost|127\.0\.0\.1):517[3-9]$/.test(origen ?? "");
const tienda = crearTienda();
let peticiones = 0;

function responder(res, status, cuerpo, origen) {
  const cabeceras = { "Content-Type": "application/json; charset=utf-8" };
  if (esOrigenPermitido(origen)) {
    cabeceras["Access-Control-Allow-Origin"] = origen;
    cabeceras["Access-Control-Allow-Headers"] = "Content-Type, Authorization";
    cabeceras["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    cabeceras.Vary = "Origin";
  }
  res.writeHead(status, cabeceras);
  res.end(cuerpo === null ? "" : JSON.stringify(cuerpo));
}

const servidor = http.createServer((req, res) => {
  const origen = req.headers.origin;
  const ruta = new URL(req.url, `http://localhost:${PUERTO}`).pathname;
  let texto = "";
  req.on("data", (trozo) => (texto += trozo));
  req.on("end", () => {
    let status;
    let cuerpo;
    if (req.method === "OPTIONS") {
      // La «preflight» que manda el navegador antes de un POST con JSON y Authorization.
      [status, cuerpo] = [204, null];
    } else if (ruta !== "/api/productos/") {
      [status, cuerpo] = [404, { detail: "No encontrado." }];
    } else if (req.method === "GET") {
      ({ status, cuerpo } = tienda.listar());
    } else if (req.method === "POST") {
      let datos;
      try {
        datos = JSON.parse(texto || "{}");
      } catch {
        datos = null;
      }
      ({ status, cuerpo } =
        datos === null
          ? { status: 400, cuerpo: { detail: "JSON mal formado." } }
          : tienda.crear(datos, req.headers.authorization));
    } else {
      [status, cuerpo] = [405, { detail: `Método «${req.method}» no permitido.` }];
    }
    peticiones += 1;
    const hora = new Date().toLocaleTimeString("es-PE");
    console.log(`${hora}  #${String(peticiones).padStart(4)}  ${req.method.padEnd(7)} ${ruta}  → ${status}`);
    responder(res, status, cuerpo, origen);
  });
});

servidor.listen(PUERTO, () => {
  console.log(`API falsa de la tienda en http://localhost:${PUERTO}/api/productos/`);
  console.log(`Llave para dar de alta productos: ${LLAVE_DE_PRUEBA}`);
  console.log("Cada petición se imprime aquí abajo. Ctrl+C para detenerla.\n");
});
servidor.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`El puerto ${PUERTO} ya está ocupado: ¿hay otra «npm run api» abierta en otra terminal?`);
    process.exit(1);
  }
  throw e;
});
