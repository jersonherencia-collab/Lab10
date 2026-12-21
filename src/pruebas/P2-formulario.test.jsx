// Parte 2 — El formulario y sus eventos: FormularioAlta, solo (sin el Catalogo).
// NO editen las pruebas: son el oráculo del laboratorio.
import { createEvent, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { FormularioAlta } from "@alta";
import { instalarApiFalsa, LLAVE, version } from "./ayuda.js";

const boton = () => screen.getByRole("button", { name: /Guardar producto|Guardando…/ });

async function llenar({ nombre = "Inca Kola 500ml", precio = "2.20", stock = "12", categoria = "Gaseosas" } = {}) {
  if (nombre) await userEvent.type(screen.getByLabelText("Nombre"), nombre);
  if (precio) await userEvent.type(screen.getByLabelText("Precio (S/)"), precio);
  if (stock) await userEvent.type(screen.getByLabelText("Stock"), stock);
  if (categoria) await userEvent.selectOptions(screen.getByLabelText("Categoría"), categoria);
}

describe(`[${version}] Parte 2 · el formulario y sus eventos`, () => {
  test("los campos son controlados: lo que se escribe queda en el formulario", async () => {
    instalarApiFalsa();
    render(<FormularioAlta llave={LLAVE} onCreado={vi.fn()} />);
    await llenar();
    await userEvent.type(screen.getByLabelText("Descripción"), "Gaseosa amarilla.");
    expect(screen.getByLabelText("Nombre")).toHaveValue("Inca Kola 500ml");
    expect(screen.getByLabelText("Precio (S/)")).toHaveValue("2.20");
    expect(screen.getByLabelText("Stock")).toHaveValue("12");
    expect(screen.getByLabelText("Categoría")).toHaveDisplayValue("Gaseosas");
    expect(screen.getByLabelText("Descripción")).toHaveValue("Gaseosa amarilla.");
  });

  test("enviar el formulario no recarga la página (el evento submit se cancela)", async () => {
    const api = instalarApiFalsa();
    render(<FormularioAlta llave={LLAVE} onCreado={vi.fn()} />);
    await llenar();
    const formulario = screen.getByRole("form", { name: "Alta de producto" });
    const envio = createEvent.submit(formulario);
    fireEvent(formulario, envio);
    expect(envio.defaultPrevented).toBe(true);
    await waitFor(() => expect(api.altas()).toHaveLength(1));
  });

  test("con datos inválidos muestra qué falta y no llama a la API", async () => {
    const api = instalarApiFalsa();
    render(<FormularioAlta llave={LLAVE} onCreado={vi.fn()} />);
    await llenar({ nombre: "", precio: "-3", stock: "1.5", categoria: "" });
    await userEvent.click(boton());
    expect(await screen.findByText("Escribe el nombre.")).toBeInTheDocument();
    expect(screen.getByText(/El precio debe ser un número mayor que cero/)).toBeInTheDocument();
    expect(screen.getByText(/El stock debe ser un número entero/)).toBeInTheDocument();
    expect(screen.getByText("Elige una categoría.")).toBeInTheDocument();
    expect(api.altas()).toHaveLength(0);
  });

  test("mientras guarda, el botón se desactiva: dos clics dan un solo alta", async () => {
    const api = instalarApiFalsa({ altaEnEspera: true });
    const onCreado = vi.fn();
    render(<FormularioAlta llave={LLAVE} onCreado={onCreado} />);
    await llenar();
    await userEvent.click(boton());
    expect(boton()).toHaveTextContent("Guardando…");
    expect(boton()).toBeDisabled();
    await userEvent.click(boton()); // el impaciente vuelve a hacer clic
    api.soltarAlta();
    await waitFor(() => expect(boton()).toHaveTextContent("Guardar producto"));
    api.soltarAlta();
    await waitFor(() => expect(onCreado).toHaveBeenCalled());
    expect(api.altas()).toHaveLength(1);
    expect(onCreado).toHaveBeenCalledTimes(1);
  });

  test("al guardar, avisa al padre con el producto que devolvió la API y deja el formulario vacío", async () => {
    instalarApiFalsa();
    const onCreado = vi.fn();
    render(<FormularioAlta llave={LLAVE} onCreado={onCreado} />);
    await llenar();
    await userEvent.click(boton());
    await waitFor(() => expect(onCreado).toHaveBeenCalledTimes(1));
    expect(onCreado.mock.calls[0][0]).toMatchObject({ id: 11, nombre: "Inca Kola 500ml", categoria_nombre: "Gaseosas", precio: "2.20" });
    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Precio (S/)")).toHaveValue("");
    expect(boton()).toBeEnabled();
  });
});
