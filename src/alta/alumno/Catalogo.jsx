// PARTE 1 — El catálogo: pide la lista a la API, la muestra y suma lo que da de alta el formulario.
// Las pruebas están en src/pruebas/P1-carga.test.jsx. Comprueben con: npm run duelo
//
// Es lo mismo que hace la guía del aula con componentWillMount, fetch y `recuperado`, pero con un componente
// funcional: useState para los datos y useEffect para pedirlos.
import { useEffect, useState } from "react";
import { listarProductos } from "./api.js";
import FormularioAlta from "./FormularioAlta.jsx";
import TablaProductos from "./TablaProductos.jsx";

export default function Catalogo({ llave }) {
  const [productos, setProductos] = useState([]);
  const [estado, setEstado] = useState("cargando"); // "cargando" | "listo" | "error"

  useEffect(() => {
    listarProductos()
      .then((lista) => {
        setProductos(lista);
        setEstado("listo");
      })
      .catch(() => setEstado("error"));
  }, []);

  function agregar(nuevo) {
    setProductos((previos) => [...previos, nuevo]);
  }

  return (
    <section aria-labelledby="titulo-catalogo" className="mb-4">
      <h2 id="titulo-catalogo" className="h4">Catálogo</h2>
      {estado === "cargando" && <p className="text-body-secondary">Cargando productos…</p>}
      {estado === "error" && <p className="alert alert-danger">No se pudo cargar el catálogo. ¿Está encendida la API?</p>}
      {estado === "listo" && <TablaProductos productos={productos} />}
      <FormularioAlta llave={llave} onCreado={agregar} />
    </section>
  );
}
