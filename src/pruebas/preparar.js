import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";

// Cada prueba instala su propia API falsa: al terminar, fetch vuelve a ser el de verdad.
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
