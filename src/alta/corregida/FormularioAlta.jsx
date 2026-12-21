// Escrito por un asistente de IA a partir de este pedido:
//   «Un formulario para dar de alta un producto: nombre, precio, stock, categoría y descripción, con
//    validación antes de enviar. Mientras guarda, que el botón diga "Guardando…".»
// Su respuesta: «Aquí está. Uso un solo manejador para todos los campos, y la validación muestra los
// errores debajo de cada uno.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useState } from "react";
import { categorias } from "@datos/productos.js";
import { ErrorApi } from "@comun/api-base.js";
import { crearProducto } from "./api.js";

const VACIO = { nombre: "", precio: "", stock: "", categoria: "", descripcion: "" };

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
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setCampos((previos) => ({ ...previos, [name]: value }));
  }

  async function guardar(evento) {
    evento.preventDefault();
    if (enviando) return;
    const encontrados = validar(campos);
    setErrores(encontrados);
    setAviso(null);
    if (Object.keys(encontrados).length > 0) return;

    setEnviando(true);
    try {
      const nuevo = await crearProducto(
        {
          nombre: campos.nombre.trim(),
          precio: campos.precio.trim(),
          stock: Number(campos.stock),
          categoria: Number(campos.categoria),
          descripcion: campos.descripcion.trim(),
        },
        llave,
      );
      onCreado(nuevo);
      setCampos(VACIO);
      setAviso({ tipo: "exito", texto: `Producto guardado: ${nuevo.nombre} (id ${nuevo.id}).` });
    } catch (error) {
      if (error instanceof ErrorApi && error.status === 400) {
        const delServidor = {};
        for (const [campo, mensajes] of Object.entries(error.cuerpo ?? {})) {
          delServidor[campo] = Array.isArray(mensajes) ? mensajes.join(" ") : String(mensajes);
        }
        setErrores(delServidor);
        setAviso({ tipo: "error", texto: "La API rechazó el producto: revisen los campos marcados." });
      } else if (error instanceof ErrorApi && (error.status === 401 || error.status === 403)) {
        setAviso({ tipo: "error", texto: "Necesitas una llave válida para dar de alta productos." });
      } else if (error instanceof ErrorApi) {
        setAviso({ tipo: "error", texto: `La API respondió con un error (${error.status}).` });
      } else {
        setAviso({ tipo: "error", texto: "No se pudo conectar con la API." });
      }
    } finally {
      setEnviando(false);
    }
  }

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
    <form aria-label="Alta de producto" onSubmit={guardar} noValidate className="card card-body mt-3">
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
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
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
        <button type="submit" className="btn btn-primary" disabled={enviando}>
          {enviando ? "Guardando…" : "Guardar producto"}
        </button>
      </div>
    </form>
  );
}
