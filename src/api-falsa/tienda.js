// La API falsa de la tienda: imita GET y POST /api/productos/ de la API de la semana 8 (DRF con token).
// La usan el servidor de `npm run api` (scripts/api-falsa.mjs) y las pruebas, para que las dos respondan igual.
// No hace falta editar este archivo.
import { categorias, productos as iniciales } from "../datos/productos.js";

// La llave (token) de la API falsa. En la API de la semana 8 cada usuario tiene la suya (`cargar_datos`).
export const LLAVE_DE_PRUEBA = "llave-de-prueba-s10";

export function crearTienda({ llave = LLAVE_DE_PRUEBA } = {}) {
  const productos = iniciales.map((p) => ({ ...p }));
  let siguienteId = Math.max(...productos.map((p) => p.id)) + 1;

  // GET /api/productos/ es público, como en la semana 8.
  function listar() {
    return { status: 200, cuerpo: productos.map((p) => ({ ...p })) };
  }

  // POST /api/productos/ exige «Authorization: Token <llave>» y valida como el serializer de la semana 8.
  function crear(datos, autorizacion) {
    if (!autorizacion) {
      return { status: 401, cuerpo: { detail: "Las credenciales de autenticación no se proveyeron." } };
    }
    if (autorizacion !== `Token ${llave}`) {
      return { status: 401, cuerpo: { detail: "Token inválido." } };
    }
    const d = datos && typeof datos === "object" ? datos : {};
    const errores = {};

    const nombre = String(d.nombre ?? "").trim();
    if (!nombre) errores.nombre = ["Este campo es requerido."];
    else if (productos.some((p) => p.nombre.toLowerCase() === nombre.toLowerCase())) {
      errores.nombre = ["Ya existe un producto con ese nombre."];
    }

    const textoPrecio = String(d.precio ?? "").trim();
    const precio = Number(textoPrecio);
    if (textoPrecio === "" || Number.isNaN(precio)) errores.precio = ["Se requiere un número válido."];
    else if (precio <= 0) errores.precio = ["El precio debe ser mayor que cero."];
    else if (!/^\d+(\.\d{1,2})?$/.test(textoPrecio)) {
      errores.precio = ["Asegúrese de que no haya más de 2 decimales."];
    }

    const stock = Number(d.stock);
    if (d.stock === undefined || d.stock === "" || !Number.isInteger(stock)) {
      errores.stock = ["Introduzca un número entero válido."];
    } else if (stock < 0) errores.stock = ["El stock no puede ser negativo."];

    const categoria = categorias.find((c) => c.id === Number(d.categoria));
    if (!categoria) errores.categoria = ["Clave primaria inválida - objeto no existe."];

    if (Object.keys(errores).length > 0) return { status: 400, cuerpo: errores };

    const nuevo = {
      id: siguienteId++,
      nombre,
      categoria: categoria.id,
      categoria_nombre: categoria.nombre,
      precio: precio.toFixed(2),
      stock,
      descripcion: String(d.descripcion ?? "").trim(),
    };
    productos.push(nuevo);
    return { status: 201, cuerpo: { ...nuevo } };
  }

  return { listar, crear };
}
