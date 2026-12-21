# Lab extra S10 — El alta de productos: eventos, un formulario y una API que puede decir que no

En la S08 la tienda tuvo una **API REST** con llave y en la S09, una **vitrina en React** con los productos copiados.
Esta semana la vitrina **se los pide a la API** y suma un **formulario para dar de alta productos**. Es lo que hace la
guía del aula, pero con componentes funcionales. Ahí aparecen los **eventos** y las preguntas que la guía no hace:
- ¿cuántas veces se pide la lista?
- ¿qué pasa si el usuario hace clic dos veces?
- ¿y si la API responde «no»?

1. **Parte 1:** la carga. `Catalogo` y `TablaProductos`: `useEffect` que pide la lista **una vez**, «Cargando…», el
   error y la fila nueva sin volver a pedir la lista.
2. **Parte 2:** el formulario y sus eventos. `FormularioAlta`: campos controlados (`onChange`), `onSubmit` sin
   recargar la página, validación y un solo envío aunque hagan doble clic.
3. **Parte 3:** la respuesta de la API. `api.js` y el `catch` del formulario: el 400, el 401 y la API apagada.
4. **Parte 4:** el duelo. Las mismas pruebas contra un alta que escribió una IA, con cuatro fallos.

La guía de laboratorio tiene el paso a paso. Se trabaja **en pareja**, en un solo repositorio.

## Empezar

Un integrante copia este repositorio con **Use this template** y agrega al otro como colaborador. Hace falta
**Node.js 20 o superior** (`node -v`). Se usan **dos terminales**:

```powershell
npm install              # React 19, Vite, Bootstrap 5 y las herramientas de pruebas
npm run api              # terminal 1: la API falsa en http://localhost:8008 (imprime la llave y cada petición)
npm run dev              # terminal 2: la página en http://localhost:5173 (su versión)
npm run duelo            # todo en rojo: es lo esperado
```

## La API

`npm run api` levanta una **API falsa** que responde como la de la semana 8:
- `GET /api/productos/` es público;
- `POST /api/productos/` exige `Authorization: Token <llave>` y valida igual que el serializer: nombre repetido,
  precio mayor que cero y stock no negativo;
- los errores tienen la misma forma que en DRF: `{"campo": ["mensaje"]}`.

Cada petición que recibe se imprime en su terminal. La llave se escribe en la página, en «Llave de la API», y no se
guarda en el código.

Los datos viven en memoria: al detener la API (Ctrl+C) y volver a arrancarla, vuelven los diez productos.

**Con su propia API de la semana 8:**
1. Agreguen `django-cors-headers` como en el Lab 10.
2. Creen un archivo `.env.local` con `VITE_API_URL=http://localhost:8000`.
3. Usen el token de su usuario.

## El duelo

Hay cuatro versiones de los mismos componentes. `vite.config.js` elige la carpeta según el modo:

```text
src/alta/alumno/      la suya: Partes 1 a 3                            npm run duelo            npm run dev
src/alta/ia/          la que escribió un asistente de IA: NO se edita  npm run duelo:ia         npm run dev:ia
src/alta/corregida/   su copia de la IA, corregida (Parte 4)           npm run duelo:corregida  npm run dev:corregida
```

```powershell
npm run duelo:ia -- --detalle     # el primer error de cada prueba en rojo
npm run corregida:iniciar         # copia src/alta/ia/ a src/alta/corregida/
```

**Las pruebas (`src/pruebas/`) no se modifican**: son el oráculo del laboratorio. Usan la misma API falsa, sin red.

## Estructura

```text
src/datos/productos.js     los productos y categorías de la API de la S08 (el contenido inicial de la API falsa)
src/api-falsa/tienda.js    la lógica de la API falsa: la usan `npm run api` y las pruebas
src/comun/api-base.js      la dirección de la API y ErrorApi, el error que lanza api.js
src/App.jsx                la página: la llave y el Catalogo
src/alta/alumno/           SU versión: api.js, Catalogo, TablaProductos y FormularioAlta
src/alta/ia/               la versión de la IA (Parte 4): no se edita
src/pruebas/               las pruebas, una por parte (P1, P2, P3): no se editan
scripts/api-falsa.mjs      el servidor de `npm run api`
scripts/duelo.mjs          corre las pruebas contra una versión y resume por parte
scripts/iniciar-corregida.mjs
```
