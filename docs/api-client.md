# Capa de red del frontend

## Qué es y por qué está en un archivo aparte

La capa de red es la parte del frontend que se comunica con la API del backend. Está en un único archivo, `src/api/client.ts`, por tres motivos:

- **Todo en un solo sitio**: la dirección base, las cabeceras y el tratamiento de errores se escriben una sola vez.
- **El resto de la app no sabe de HTTP**: usa funciones sencillas (`getItems`, `createItem`…) sin saber nada de `fetch`. Si cambia la forma de hacer las peticiones, solo hay que tocar este archivo.
- **Está tipada**: cada función indica qué envía y qué devuelve, así que TypeScript avisa si se usa mal una respuesta.

## Conexión con el backend en desarrollo

En desarrollo, el frontend (Vite) se sirve en `http://localhost:5173` y el backend en `http://localhost:3000`. Al ser orígenes distintos, el navegador bloquearía las peticiones (CORS).

Para evitarlo, `vite.config.ts` tiene un **proxy**: toda petición que empiece por `/api` se reenvía al backend.

```ts
server: {
  proxy: {
    '/api': 'http://localhost:3000',
  },
},
```

Así, el frontend usa direcciones relativas (`/api/v1/items`), que funcionan igual en producción, donde frontend y backend comparten dominio en Vercel.

## La dirección de la API: variable de entorno

La dirección base no está escrita en el código: `client.ts` la lee de la variable de entorno `VITE_API_URL`.

```ts
const API_URL = import.meta.env.VITE_API_URL ?? '/api/v1'
```

- En local, su valor está en el archivo `.env` (que no se sube a GitHub; la plantilla es `.env.example`).
- En Vercel, está en Settings → Environment Variables.
- Si no existe, se usa `/api/v1` por defecto (el operador `??`).

Se explica con más detalle en [deployment.md](deployment.md).

## La función `request`

Todas las peticiones pasan por una función interna, `request`, que no se exporta. Se encarga de lo que es común a cualquier petición:

1. Construye la dirección (`/api/v1` + la ruta) y envía la cabecera `Content-Type: application/json`.
2. Si no hay conexión, lanza el error «No se ha podido conectar con el servidor.».
3. Si el backend responde con un error (4xx o 5xx), lee su mensaje (`{ "error": "..." }`) y lo lanza.
4. Si todo va bien, devuelve los datos, o nada si la respuesta es 204.

Es genérica (`request<T>`): cada función indica el tipo que espera recibir. Así, las funciones exportadas solo definen su ruta, su método y su cuerpo, y la lógica común está escrita una sola vez.

## Funciones del cliente

| Función | Método y ruta | Envía | Devuelve |
|---|---|---|---|
| `getItems()` | GET `/api/v1/items` | nada | `Item[]` |
| `createItem(newItem)` | POST `/api/v1/items` | `NewItem` | `Item` |
| `updateItem(id, changes)` | PATCH `/api/v1/items/:id` | `ItemChanges` | `Item` |
| `deleteItem(id)` | DELETE `/api/v1/items/:id` | nada | nada (`void`) |
| `getPurchases()` | GET `/api/v1/purchases` | nada | `Purchase[]` |
| `finishPurchase()` | POST `/api/v1/purchases` | nada | `Purchase` |

Si una petición falla, la función lanza un `Error` con un mensaje en español, listo para mostrarse al usuario. Quien la llama decide cómo enseñarlo.

## Contrato de tipos

Los tipos del frontend (`src/types/index.ts`) forman el **contrato** con el backend y coinciden con los de `server/src/types/index.ts`:

| Tipo | Dirección | Para qué |
|---|---|---|
| `NewItem` | frontend → backend | Crear un producto: `name` y, opcionalmente, `quantity` y `unit`. El `id` y la `section` los pone el servidor. |
| `ItemChanges` | frontend → backend | Modificar un producto: `checked`, `important` y `section`, todos opcionales. |
| `Item` | backend → frontend | Un producto completo. |
| `Purchase` | backend → frontend | Una compra del historial. |
| `ApiErrorResponse` | backend → frontend | Un error: `{ error: string }`, para mostrar el mensaje al usuario. |

Tienen que coincidir porque ambos lados se comunican con JSON y cada uno espera una forma concreta. Si no coincidieran, el backend rechazaría las peticiones o el frontend leería campos que no existen. Al tenerlos tipados, TypeScript detecta esos fallos al escribir el código.

## Los tres estados de red en la interfaz

| Estado | Lista de productos (`ItemList`) | Formulario (`AddItemForm`) |
|---|---|---|
| **Carga** | «Cargando tu lista...» | Botón gris y desactivado, «Añadiendo...» |
| **Éxito** | La lista agrupada por secciones, o «Tu lista está vacía.» | «Añadido: Leche» y campos vacíos |
| **Error** | Mensaje en rojo y botón **«Reintentar»** | Mensaje en rojo bajo el formulario; lo escrito se conserva y la lista sigue visible |

Los estados de la lista viven en el hook `useItems` (`loading`, `error` y `retry`) y se comparten con el Context. El formulario tiene su propio estado `saving`. Desactivar el botón mientras se envía evita crear el mismo producto dos veces.

## El backend, única fuente de verdad

Los datos solo se guardan en el backend y el frontend muestra lo que el servidor devuelve. Para cumplirlo, en `useItems`:

- Se eliminaron los datos de prueba (`sampleItems`); la lista se carga con `getItems()` al abrir la app.
- El frontend ya no genera el `id` ni la sección: los asigna el servidor al crear el producto.
- Tras crear o modificar un producto, la pantalla se actualiza con el producto que devuelve el servidor, no con una copia hecha en el navegador.

Por eso, al recargar la página, la lista se mantiene: se vuelve a pedir al backend. Mientras el backend guarde los datos en memoria, se pierden si el servidor se reinicia; en la fase 6 pasará a una base de datos.