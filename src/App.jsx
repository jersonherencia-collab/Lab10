import { useState } from "react";
import { Catalogo } from "@alta";
import { API_URL } from "@comun/api-base.js";

// La versión que se ve la elige el modo de Vite: `npm run dev` (la suya), `npm run dev:ia`, `npm run dev:corregida`.
// La llave vive solo en el estado: no se escribe en el código ni en el repositorio (en un sistema real, la daría
// un inicio de sesión).
export default function App() {
  const [llave, setLlave] = useState("");

  return (
    <main className="container py-4">
      <header className="mb-4">
        <h1 className="h3">Tienda · alta de productos</h1>
        <p className="text-body-secondary mb-2">
          Versión: <code>{import.meta.env.ALTA_VERSION}</code> · API: <code>{API_URL}</code>
        </p>
        <div className="row g-2 align-items-center">
          <div className="col-auto">
            <label htmlFor="llave" className="col-form-label">Llave de la API</label>
          </div>
          <div className="col-auto">
            <input
              id="llave"
              type="password"
              className="form-control"
              autoComplete="off"
              value={llave}
              onChange={(e) => setLlave(e.target.value)}
            />
          </div>
          <div className="col-auto form-text">La imprime `npm run api` al arrancar.</div>
        </div>
      </header>
      <Catalogo llave={llave} />
    </main>
  );
}
