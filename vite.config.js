import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const raiz = path.dirname(fileURLToPath(import.meta.url));

// De qué carpeta salen los componentes según el modo (`--mode <versión>`).
// La aplicación y las pruebas importan "@alta", que apunta a una de estas carpetas.
// Los componentes importan lo común con "@comun/..." (la API) y "@datos/..." (las categorías).
const VERSIONES = {
  alumno: "src/alta/alumno", // la suya: Partes 1 a 3
  ia: "src/alta/ia", // la que escribió un asistente de IA: no se edita
  corregida: "src/alta/corregida", // su copia de la IA, corregida (Parte 4)
  solucion: "teacher/solucion", // la del docente: no viene en su copia
};

const AVISOS = {
  corregida: "Todavía no existe src/alta/corregida/. Créala con: npm run corregida:iniciar",
  solucion: "La versión «solucion» no está disponible en esta copia: vive en teacher/, que solo tiene el docente.",
};

export default defineConfig(({ mode }) => {
  // `vite` sin --mode usa "development" y `vite build`, "production": las dos son la versión del alumno.
  const version = VERSIONES[mode] ? mode : "alumno";
  const carpeta = path.join(raiz, VERSIONES[version]);
  if (!fs.existsSync(carpeta)) {
    throw new Error(AVISOS[version] ?? `No existe ${VERSIONES[version]}`);
  }

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@alta": carpeta,
        // Lo común a todas las versiones (así un archivo funciona igual en src/alta/ y en teacher/).
        "@comun": path.join(raiz, "src", "comun"),
        "@datos": path.join(raiz, "src", "datos"),
      },
    },
    define: { "import.meta.env.ALTA_VERSION": JSON.stringify(version) },
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: "./src/pruebas/preparar.js",
      include: ["src/**/*.test.{js,jsx}"],
    },
  };
});
