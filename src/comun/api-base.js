// Lo común a todas las versiones: dónde está la API y el error que lanzan las funciones de api.js.
// No hace falta editar este archivo.

// Por defecto, la API falsa de `npm run api`. Para usar la API de la semana 8 (Django en el puerto 8000, con
// django-cors-headers como en el Lab 10), creen un archivo .env.local con: VITE_API_URL=http://localhost:8000
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8008";

// Lo lanza api.js cuando la API responde, pero con un código que no es 2xx (400, 401, 500...).
// `status` es el código y `cuerpo`, el JSON que devolvió (por ejemplo, {"precio": ["El precio debe ser..."]}).
// Si la API ni siquiera responde (apagada, sin red, CORS), fetch lanza un TypeError, no un ErrorApi.
export class ErrorApi extends Error {
  constructor(status, cuerpo) {
    super(`La API respondió ${status}`);
    this.name = "ErrorApi";
    this.status = status;
    this.cuerpo = cuerpo;
  }
}
