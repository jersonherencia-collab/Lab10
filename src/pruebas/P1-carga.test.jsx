// Parte 1 — La carga: el Catalogo pide la lista a la API y la muestra en la tabla.
// NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Catalogo } from "@alta";
import { esperar, instalarApiFalsa, LLAVE, version, vigilarConsola } from "./ayuda.js";

const filas = () => within(screen.getByRole("table")).getAllByRole("row").slice(1); // sin la cabecera

describe(`[${version}] Parte 1 · la carga`, () => {
  test("mientras la API no responde, muestra «Cargando productos…»", async () => {
    instalarApiFalsa();
    render(<Catalogo llave={LLAVE} />);
    expect(screen.getByText("Cargando productos…")).toBeInTheDocument();
    await screen.findByText("Fanta 500ml");
    expect(screen.queryByText("Cargando productos…")).not.toBeInTheDocument();
  });

  test("muestra en la tabla los diez productos que devuelve la API, con el precio en soles", async () => {
    instalarApiFalsa();
    render(<Catalogo llave={LLAVE} />);
    await screen.findByText("Fanta 500ml");
    expect(filas()).toHaveLength(10);
    const fanta = filas()[0];
    expect(within(fanta).getByText("Gaseosas")).toBeInTheDocument();
    expect(within(fanta).getByText("S/ 1.80")).toBeInTheDocument();
    expect(screen.getByText("Triángulo")).toBeInTheDocument();
  });

  test("pide la lista a la API una sola vez, aunque el componente se vuelva a pintar", async () => {
    const api = instalarApiFalsa();
    render(<Catalogo llave={LLAVE} />);
    await screen.findByText("Fanta 500ml");
    await userEvent.type(screen.getByLabelText("Nombre"), "Inca"); // cada tecla vuelve a pintar
    await esperar(100);
    expect(api.listas()).toBe(1);
  });

  test("si la API falla, avisa en lugar de quedarse cargando", async () => {
    instalarApiFalsa({ listaRota: true });
    render(<Catalogo llave={LLAVE} />);
    expect(await screen.findByText(/No se pudo cargar el catálogo/)).toBeInTheDocument();
    expect(screen.queryByText("Cargando productos…")).not.toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  test("el producto que se da de alta aparece en la tabla sin volver a pedir la lista", async () => {
    const api = instalarApiFalsa();
    render(<Catalogo llave={LLAVE} />);
    await screen.findByText("Fanta 500ml");
    await userEvent.type(screen.getByLabelText("Nombre"), "Inca Kola 500ml");
    await userEvent.type(screen.getByLabelText("Precio (S/)"), "2.20");
    await userEvent.type(screen.getByLabelText("Stock"), "12");
    await userEvent.selectOptions(screen.getByLabelText("Categoría"), "Gaseosas");
    await userEvent.click(screen.getByRole("button", { name: "Guardar producto" }));
    await screen.findByText(/Producto guardado/);
    await esperar(100);
    expect(filas()).toHaveLength(11);
    expect(within(filas()[10]).getByText("Inca Kola 500ml")).toBeInTheDocument();
    expect(within(filas()[10]).getByText("11")).toBeInTheDocument(); // el id lo pone la API, no la vitrina
    expect(api.listas()).toBe(1);
  });

  test("cada fila tiene una key estable (React no avisa nada)", async () => {
    instalarApiFalsa();
    const avisos = vigilarConsola();
    render(<Catalogo llave={LLAVE} />);
    await screen.findByText("Fanta 500ml");
    expect(avisos().filter((a) => a.includes("key"))).toEqual([]);
  });
});
