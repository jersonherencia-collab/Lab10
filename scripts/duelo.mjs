// Corre las pruebas contra una versión del alta de productos y resume el resultado por parte.
//
//   npm run duelo                     su versión (src/alta/alumno/)
//   npm run duelo:ia                  la que escribió el asistente de IA (src/alta/ia/)
//   npm run corregida:iniciar         copia src/alta/ia/ a src/alta/corregida/ (Parte 4)
//   npm run duelo:corregida           su copia corregida de la IA
//   npm run duelo:ia -- --detalle     además, el primer error de cada prueba en rojo
//
// Las pruebas (src/pruebas/) no se tocan: son el oráculo. Lo que cambia es el código de su versión.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const version = process.argv[2] ?? "alumno";
const detalle = process.argv.includes("--detalle");
const PARTES = {
  P1: "Parte 1 · la carga",
  P2: "Parte 2 · el formulario",
  P3: "Parte 3 · la respuesta de la API",
};
const verde = (t) => `\x1b[32m${t}\x1b[0m`;
const rojo = (t) => `\x1b[31m${t}\x1b[0m`;

const salida = path.join(os.tmpdir(), `duelo-alta-${process.pid}.json`);
const vitest = path.join(raiz, "node_modules", "vitest", "vitest.mjs");
if (!fs.existsSync(vitest)) {
  console.error("No encuentro vitest: ejecuta primero «npm install» en la raíz del proyecto.");
  process.exit(1);
}
const proceso = spawnSync(
  process.execPath,
  [vitest, "run", "--mode", version, "--reporter=json", `--outputFile=${salida}`],
  { cwd: raiz, encoding: "utf-8" },
);
if (!fs.existsSync(salida)) {
  console.error((proceso.stdout + proceso.stderr).slice(-3000));
  console.error(rojo(`Las pruebas no llegaron a correr con la versión «${version}» (mira el error de arriba).`));
  process.exit(1);
}
const informe = JSON.parse(fs.readFileSync(salida, "utf-8"));
fs.rmSync(salida, { force: true });

const porParte = {};
for (const archivo of informe.testResults) {
  const parte = path.basename(archivo.name).slice(0, 2);
  porParte[parte] ??= [];
  if (archivo.assertionResults.length === 0) {
    // El archivo entero falló al cargar (por ejemplo, un error de sintaxis en un componente).
    porParte[parte].push({ title: `(no cargó) ${path.basename(archivo.name)}`, status: "failed", failureMessages: [archivo.message] });
  }
  porParte[parte].push(...archivo.assertionResults);
}

console.log(`\nVersión: ${version}`);
let total = 0;
let verdes = 0;
const rojas = [];
for (const [parte, titulo] of Object.entries(PARTES)) {
  const pruebas = porParte[parte] ?? [];
  const ok = pruebas.filter((p) => p.status === "passed").length;
  total += pruebas.length;
  verdes += ok;
  const linea = `${titulo.padEnd(32)} ${String(ok).padStart(2)} de ${String(pruebas.length).padStart(2)} en verde`;
  console.log(ok === pruebas.length ? verde(linea) : rojo(linea));
  for (const p of pruebas.filter((p) => p.status !== "passed")) {
    console.log(`    - ${p.title}`);
    rojas.push(p);
  }
}
console.log("");
if (verdes === total) {
  console.log(verde(`Todo en verde: ${verdes} de ${total}.`));
  process.exit(0);
}
console.log(rojo(`${total - verdes} en rojo de ${total}.`));
if (detalle) {
  for (const p of rojas) {
    const primera = (p.failureMessages?.[0] ?? "").split("\n").find((l) => l.trim()) ?? "";
    console.log(`\n✘ ${p.title}\n  ${primera.replace(raiz, ".")}`);
  }
} else {
  const comando = version === "alumno" ? "npm run duelo" : `npm run duelo:${version}`;
  console.log(`Para ver por qué falla cada una: ${comando} -- --detalle`);
}
process.exit(1);
