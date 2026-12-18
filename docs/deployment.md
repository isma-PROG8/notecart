# Despliegue de NoteCart

## Dónde está publicado

| Parte | Dirección |
|---|---|
| App (frontend) | https://notecart-psi.vercel.app |
| API (backend) | https://notecart-psi.vercel.app/api/v1 |

Frontend y API están en el **mismo proyecto de Vercel** y en la **misma dirección**. La versión pública sale de la rama `main`; cada rama subida a GitHub genera además una versión de prueba (**Preview**) con su propia dirección.

## Cómo funciona en Vercel

El proyecto se despliega en dos partes:

- **Frontend**: Vercel ejecuta `npm run build` (preset de Vite) y sirve la carpeta `dist/` como archivos estáticos.
- **Backend**: el archivo `api/index.ts` importa la app de Express (`server/src/app.ts`) y la exporta. Vercel lo convierte en una **función** que se arranca cuando llega una petición, en vez de un servidor encendido todo el tiempo. Por eso no lleva `app.listen`: eso solo se usa en local, en `server/src/index.ts`.

```ts
// api/index.ts
import app from '../server/src/app.js'

export default app
```

`vercel.json` reparte las peticiones:

```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}
```

- Lo que empieza por `/api/` va a la función del backend. Express recibe la dirección completa, así que sus rutas (`/api/v1/items`…) funcionan igual que en local.
- El resto devuelve `index.html`, para que React Router muestre la página. Sin esta regla, entrar directamente en `/shopping` o recargar ahí daría un 404 de Vercel.

## Variables de entorno

La dirección de la API se configura con la variable **`VITE_API_URL`**, que lee `src/api/client.ts`. Así no está escrita en el código: si el backend cambiara de dirección, solo habría que cambiar la variable. Lleva el prefijo `VITE_` porque Vite solo envía al navegador las variables que empiezan así, y se incluye en el código al compilar.

| Dónde | Archivo o lugar | Valor |
|---|---|---|
| Local | `.env` (no se sube a GitHub; plantilla en `.env.example`) | `/api/v1` |
| Vercel | Settings → Environment Variables (Production y Preview) | `/api/v1` |

El valor no lleva dominio porque, en Vercel, frontend y API comparten dirección, y en local el proxy de Vite reenvía `/api` al backend. Si la variable no existe, `client.ts` usa `/api/v1` por defecto.

La conexión con la base de datos usa la variable **`DATABASE_URL`**, que lee `server/src/config/db.ts`. Lleva la contraseña de Neon, así que nunca se sube a GitHub.

| Dónde | Archivo o lugar | Valor |
|---|---|---|
| Local | `server/.env` (no se sube a GitHub; plantilla en `server/.env.example`) | URL de conexión de Neon |
| Vercel | Settings → Environment Variables (Production y Preview), tipo *Sensitive* | URL de conexión de Neon |

## Cambios necesarios para desplegar el backend

| Cambio | Por qué |
|---|---|
| Extensión `.js` en los `import` del backend (`'./app.js'`, `'../types/index.js'`) | En Vercel el código se ejecuta ya convertido a JavaScript con Node, que exige la extensión en los `import`. En local no hacía falta porque `tsx` la resuelve solo. |
| Express en el `package.json` de la raíz | Vercel solo instala las dependencias de la raíz, no las de `server/`. |
| Nueva regla en `vercel.json` y excepción en la de la SPA | Para que `/api/...` vaya a la función del backend y no devuelva la página de React. |
| `pg` en el `package.json` de la raíz | Igual que Express: Vercel solo instala las dependencias de la raíz. |

## Pasos para desplegar

1. Trabajar en una rama (`deployment`) y comprobar en local que `npm run build` termina sin errores.
2. Crear la variable `VITE_API_URL` en Vercel (Production y Preview).
3. Subir la rama (`git push`): Vercel crea un **Preview** automáticamente.
4. Probar el Preview: la API, las páginas, la recarga en `/shopping`, el 404 y la consola.
5. Fusionar `deployment` en `dev` y hacer un Pull Request de `dev` a `main`.
6. Al fusionar en `main`, Vercel despliega la versión de **producción**.

## Comprobación en producción

| Prueba | Resultado |
|---|---|
| `GET /api/v1/items` responde | ✅ |
| Añadir «Sardinas», 3, latas → 201 en Latas y conservas | ✅ |
| Añadir sin nombre → 400 | ✅ |
| Ruta de API inexistente (`/api/v1/hola`) → 404 en JSON | ✅ |
| Entrar directamente en `/shopping` carga la app con datos del backend | ✅ |
| Tachar y finalizar la compra; aparece en el Historial | ✅ (probado en Preview) |
| `/hola` muestra la página 404 de la app | ✅ |
| Consola sin errores | ✅ |

## Limitación conocida (antes)

Como los datos se guardan **en memoria**, cuando la función de Vercel se reinicia (por ejemplo, tras un rato sin uso o en un nuevo despliegue) se pierden la lista y el historial. Además, Vercel puede atender peticiones con varias copias de la función a la vez, y cada una tiene su propia memoria. Se resolverá en la siguiente fase guardando los datos en una base de datos (PostgreSQL con Neon).
## Datos persistentes

Al principio los datos se guardaban **en memoria**, y se perdían cada vez que la función de Vercel se reiniciaba. Ahora se guardan en una base de datos **PostgreSQL en Neon**, así que la lista y el historial se mantienen aunque el servidor se reinicie. Detalle en [database.md](database.md).