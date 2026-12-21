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
    // TODO 3. Pedir la lista con listarProductos(): si llega, guardarla con setProductos y pasar a "listo";
    //         si falla (.catch), pasar a "error". OJO con el segundo argumento de useEffect: la lista se pide
    //         UNA sola vez, al montar el componente. ¿Qué pasa si no lo ponen? Miren la terminal de `npm run api`.
  }, []);

  function agregar(nuevo) {
    // TODO 4. Sumar al final de la lista el producto que devolvió la API, con un arreglo NUEVO (como en la
    //         semana 9: nada de push). Pista: setProductos((previos) => ...).
  }

  return (
    <section aria-labelledby="titulo-catalogo" className="mb-4">
      <h2 id="titulo-catalogo" className="h4">Catálogo</h2>
      {/* TODO 5. Según `estado`:
                  "cargando" → <p className="text-body-secondary">Cargando productos…</p>
                  "error"    → <p className="alert alert-danger">No se pudo cargar el catálogo. ¿Está encendida la API?</p>
                  "listo"    → la tabla (y solo entonces). */}
      <TablaProductos productos={productos} />
      <FormularioAlta llave={llave} onCreado={agregar} />
    </section>
  );
}
