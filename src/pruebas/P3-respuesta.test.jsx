// Parte 3 — La respuesta de la API: api.js y lo que el formulario hace con un sí, un no o un silencio.
// NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { FormularioAlta, listarProductos } from "@alta";
import { ErrorApi } from "@comun/api-base.js";
import { esperar, instalarApiFalsa, LLAVE, version } from "./ayuda.js";

async function darDeAlta({ nombre = "Inca Kola 500ml", precio = "2.20", stock = "12", categoria = "Gaseosas" } = {}) {
  await userEvent.type(screen.getByLabelText("Nombre"), nombre);
  await userEvent.type(screen.getByLabelText("Precio (S/)"), precio);
  await userEvent.type(screen.getByLabelText("Stock"), stock);
  await userEvent.selectOptions(screen.getByLabelText("Categoría"), categoria);
  await userEvent.click(screen.getByRole("button", { name: "Guardar producto" }));
}

describe(`[${version}] Parte 3 · la respuesta de la API`, () => {
  test("envía el producto como JSON, con la llave en la cabecera Authorization", async () => {
    const api = instalarApiFalsa();
    render(<FormularioAlta llave={LLAVE} onCreado={vi.fn()} />);
    await darDeAlta();
    await waitFor(() => expect(api.altas()).toHaveLength(1));
    const [alta] = api.altas();
    expect(alta.ruta).toBe("/api/productos/");
    expect(alta.cabeceras.get("Content-Type")).toMatch(/application\/json/);
    expect(alta.cabeceras.get("Authorization")).toBe(`Token ${LLAVE}`);
    const datos = JSON.parse(alta.cuerpo);
    expect(datos.nombre).toBe("Inca Kola 500ml");
    expect(Number(datos.precio)).toBe(2.2);
    expect(Number(datos.stock)).toBe(12);
    expect(Number(datos.categoria)).toBe(3);
  });

  test("si la API rechaza el producto (400), muestra su mensaje y NO lo da por guardado", async () => {
    instalarApiFalsa();
    const onCreado = vi.fn();
    render(<FormularioAlta llave={LLAVE} onCreado={onCreado} />);
    await darDeAlta({ nombre: "Fanta 500ml" }); // ya existe: eso solo lo sabe la API
    expect(await screen.findByText("Ya existe un producto con ese nombre.")).toBeInTheDocument();
    await esperar(50);
    expect(screen.queryByText(/Producto guardado/)).not.toBeInTheDocument();
    expect(onCreado).not.toHaveBeenCalled();
  });

  test("con una llave que no vale (401), pide la llave y NO lo da por guardado", async () => {
    instalarApiFalsa();
    const onCreado = vi.fn();
    render(<FormularioAlta llave="llave-equivocada" onCreado={onCreado} />);
    await darDeAlta();
    expect(await screen.findByText("Necesitas una llave válida para dar de alta productos.")).toBeInTheDocument();
    await esperar(50);
    expect(screen.queryByText(/Producto guardado/)).not.toBeInTheDocument();
    expect(onCreado).not.toHaveBeenCalled();
  });

  test("si la API no contesta, avisa y deja volver a intentarlo", async () => {
    instalarApiFalsa({ caida: true });
    const onCreado = vi.fn();
    render(<FormularioAlta llave={LLAVE} onCreado={onCreado} />);
    await darDeAlta();
    expect(await screen.findByText("No se pudo conectar con la API.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Guardar producto" })).toBeEnabled();
    expect(screen.getByLabelText("Nombre")).toHaveValue("Inca Kola 500ml"); // no se pierde lo escrito
    expect(onCreado).not.toHaveBeenCalled();
  });

  test("listarProductos devuelve la lista, y lanza ErrorApi con el código si la API responde con error", async () => {
    instalarApiFalsa();
    const lista = await listarProductos();
    expect(lista).toHaveLength(10);
    instalarApiFalsa({ listaRota: true });
    const error = await listarProductos().catch((e) => e);
    expect(error).toBeInstanceOf(ErrorApi);
    expect(error.status).toBe(500);
  });
});
