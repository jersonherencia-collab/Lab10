// Copia la versión de la IA (src/alta/ia) a src/alta/corregida, la carpeta que ustedes corrigen.
//   npm run corregida:iniciar               (no pisa una copia que ya exista)
//   npm run corregida:iniciar -- --forzar   (empieza de cero desde la IA)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origen = path.join(raiz, "src", "alta", "ia");
const destino = path.join(raiz, "src", "alta", "corregida");

if (!fs.existsSync(origen)) {
  console.error("No encuentro src/alta/ia: ejecuta el comando desde la raíz del proyecto.");
  process.exit(1);
}
if (fs.existsSync(destino) && !process.argv.includes("--forzar")) {
  console.error("src/alta/corregida ya existe y tiene sus arreglos. Para empezar de cero: npm run corregida:iniciar -- --forzar");
  process.exit(1);
}
fs.rmSync(destino, { recursive: true, force: true });
fs.cpSync(origen, destino, { recursive: true });
console.log("Copiado src/alta/ia/ → src/alta/corregida/.");
console.log("Edita SOLO src/alta/corregida/ y comprueba con: npm run duelo:corregida");
