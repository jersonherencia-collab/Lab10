// PARTE 2 (y el final de la 3) — El formulario de alta. Las pruebas están en src/pruebas/P2-formulario.test.jsx
// y en P3-respuesta.test.jsx. Comprueben con: npm run duelo
import { useState } from "react";
import { categorias } from "@datos/productos.js";
import { ErrorApi } from "@comun/api-base.js";
import { crearProducto } from "./api.js";

const VACIO = { nombre: "", precio: "", stock: "", categoria: "", descripcion: "" };

// Devuelve { campo: "mensaje" } con lo que está mal; {} si todo está bien. Ya está hecha.
function validar(campos) {
  const errores = {};
  if (campos.nombre.trim() === "") errores.nombre = "Escribe el nombre.";
  if (!/^\d+(\.\d{1,2})?$/.test(campos.precio.trim()) || Number(campos.precio) <= 0) {
    errores.precio = "El precio debe ser un número mayor que cero, con hasta dos decimales.";
  }
  if (!/^\d+$/.test(campos.stock.trim())) errores.stock = "El stock debe ser un número entero, de 0 para arriba.";
  if (campos.categoria === "") errores.categoria = "Elige una categoría.";
  return errores;
}

export default function FormularioAlta({ llave, onCreado }) {
  const [campos, setCampos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [aviso, setAviso] = useState(null); // { tipo: "exito" | "error", texto }
  const [enviando, setEnviando] = useState(false);

  // TODO 6. Un solo manejador de onChange para todos los campos: el `name` del campo dice qué propiedad de
  //         `campos` cambia. Con un objeto NUEVO: setCampos((previos) => ({ ...previos, [name]: value })).
  function cambiar(evento) {}

  async function guardar(evento) {
    // TODO 7. Lo primero, antes de cualquier await: que el navegador NO envíe el formulario por su cuenta
    //         (si no, recarga la página y se pierde todo). Y si ya se está enviando, no hacer nada.
    const encontrados = validar(campos);
    setErrores(encontrados);
    setAviso(null);
    if (Object.keys(encontrados).length > 0) return; // con errores no se llama a la API

    // TODO 8. Marcar que se está enviando (el botón se desactiva) y, en un try / catch / finally:
    //         - try: const nuevo = await crearProducto({ nombre, precio, stock, categoria, descripcion }, llave),
    //           con el nombre, el precio y la descripción sin espacios de sobra (trim) y el stock y la categoría
    //           como números. Luego onCreado(nuevo), vaciar el formulario y el aviso de éxito:
    //           `Producto guardado: ${nuevo.nombre} (id ${nuevo.id}).`
    //         - catch (error): TODO 14 (Parte 3).
    //         - finally: dejar de enviar, pase lo que pase.

    // TODO 14. (Parte 3) Qué decir según el error:
    //         - ErrorApi con status 400: los mensajes de la API debajo de cada campo (error.cuerpo trae
    //           { campo: ["mensaje", ...] }: unirlos con join(" ") y guardarlos con setErrores) y el aviso
    //           "La API rechazó el producto: revisen los campos marcados."
    //         - ErrorApi con 401 o 403: "Necesitas una llave válida para dar de alta productos."
    //         - otro ErrorApi: `La API respondió con un error (${error.status}).`
    //         - cualquier otro error (fetch no pudo conectar): "No se pudo conectar con la API."
    //         Lo escrito en el formulario NO se borra si algo falla.
  }

  // Las propiedades de cada campo controlado: id (para el label), name, value y onChange.
  const campo = (name) => ({
    id: `alta-${name}`,
    name,
    value: campos[name],
    onChange: cambiar,
    className: `form-control${errores[name] ? " is-invalid" : ""}`,
    "aria-invalid": Boolean(errores[name]),
  });
  const error = (name) => errores[name] && <div className="invalid-feedback">{errores[name]}</div>;

  return (
    // TODO 9. El formulario: aria-label="Alta de producto", noValidate y el evento onSubmit (no onClick en el
    //         botón: así también se envía con Enter).
    <form className="card card-body mt-3">
      <h3 className="h5">Dar de alta un producto</h3>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="alta-nombre" className="form-label">Nombre</label>
          <input type="text" {...campo("nombre")} />
          {error("nombre")}
        </div>
        <div className="col-md-3">
          <label htmlFor="alta-precio" className="form-label">Precio (S/)</label>
          <input type="text" inputMode="decimal" {...campo("precio")} />
          {error("precio")}
        </div>
        <div className="col-md-3">
          <label htmlFor="alta-stock" className="form-label">Stock</label>
          <input type="text" inputMode="numeric" {...campo("stock")} />
          {error("stock")}
        </div>
        <div className="col-md-6">
          <label htmlFor="alta-categoria" className="form-label">Categoría</label>
          <select {...campo("categoria")} className={`form-select${errores.categoria ? " is-invalid" : ""}`}>
            <option value="">Elige una categoría</option>
            {/* TODO 10. Una <option> por cada categoría de `categorias`, con key y value = id, y el nombre. */}
          </select>
          {error("categoria")}
        </div>
        <div className="col-md-6">
          <label htmlFor="alta-descripcion" className="form-label">Descripción</label>
          <textarea rows={1} {...campo("descripcion")} />
          {error("descripcion")}
        </div>
      </div>
      {aviso && (
        <p className={`alert ${aviso.tipo === "exito" ? "alert-success" : "alert-danger"} mt-3 mb-0`}>{aviso.texto}</p>
      )}
      <div className="mt-3">
        {/* TODO 11. Mientras se envía: el botón desactivado (disabled) y con el texto "Guardando…";
                     si no, "Guardar producto". */}
        <button type="submit" className="btn btn-primary">
          Guardar producto
        </button>
      </div>
    </form>
  );
}
