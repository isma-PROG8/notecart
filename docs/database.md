# Base de datos

## Por qué una base de datos

Antes, la lista y el historial se guardaban en la memoria del servidor, así que se perdían cada vez que el servidor se reiniciaba. En Vercel esto pasaba solo, sin avisar. Ahora se guardan en una base de datos PostgreSQL en Neon y no se pierden nunca. Además, tener una base de datos real ha permitido añadir mejoras, como la **lista familiar**: cada lista tiene un código, y quien lo tiene comparte la misma lista.

## Neon

**Neon** es un servicio que ofrece bases de datos **PostgreSQL en la nube**. No hay que instalar nada en el ordenador: la base de datos está en los servidores de Neon (en Frankfurt), y la app se conecta a ella por internet. Lo he elegido porque me lo sugirió el profesor, tiene un plan gratuito suficiente para el proyecto y funciona bien con Vercel.

## Tablas

**Tabla `lists`:** las listas, cada una con su código para compartirla.

| Columna | Tipo | Para qué sirve |
|---|---|---|
| `id` | UUID | Identificador interno (lo genera Neon) |
| `code` | TEXT | Código de 6 caracteres que ve el usuario (único) |
| `created_at` | TIMESTAMPTZ | Fecha de creación |

**Tabla `items`:** los productos de cada lista.

| Columna | Tipo | Para qué sirve |
|---|---|---|
| `id` | UUID | Identificador único (lo genera Neon) |
| `list_id` | UUID | Lista a la que pertenece |
| `name` | TEXT | Nombre del producto (obligatorio) |
| `quantity` | INTEGER | Cantidad (opcional) |
| `unit` | TEXT | Unidad: kg, latas… (opcional) |
| `checked` | BOOLEAN | Si está marcado en la compra |
| `important` | BOOLEAN | Si está marcado como importante |
| `section` | TEXT | Sección del supermercado |
| `created_at` | TIMESTAMPTZ | Fecha de creación, para ordenar la lista |

**Tabla `purchases`:** las compras finalizadas, que forman el historial de cada lista.

| Columna | Tipo | Para qué sirve |
|---|---|---|
| `id` | UUID | Identificador único |
| `list_id` | UUID | Lista a la que pertenece |
| `date` | TIMESTAMPTZ | Fecha y hora de la compra |
| `items` | JSONB | Copia de los productos de esa compra |

`list_id` es una **clave foránea**: solo admite el `id` de una lista que exista. Con `ON DELETE CASCADE`, si se borra una lista, se borran también sus productos y sus compras.

## Crear las tablas

Para usar el proyecto con otra base de datos (por ejemplo, para probarlo en local con tu propia cuenta de Neon), hay que crear las tablas una vez, desde el **SQL Editor** de Neon. La tabla `lists` va primero, porque las otras dos dependen de ella:

```sql
CREATE TABLE lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  quantity INTEGER,
  unit TEXT,
  checked BOOLEAN NOT NULL DEFAULT false,
  important BOOLEAN NOT NULL DEFAULT false,
  section TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  date TIMESTAMPTZ NOT NULL DEFAULT now(),
  items JSONB NOT NULL
);
```

Después, copia la URL de conexión de tu proyecto de Neon en `server/.env` (plantilla en `server/.env.example`). La URL lleva la contraseña: nunca se sube a GitHub ni se comparte.

## Conexión

El backend usa el paquete `pg`. En `server/src/config/db.ts` se crea un *pool* de conexiones con la URL de Neon, que se lee de la variable de entorno `DATABASE_URL`. La URL lleva la contraseña, así que nunca está en el código:

- **En local** está en `server/.env`, que Git ignora. El script `dev` lo carga con `--env-file=.env`.
- **En Vercel** está en la variable `DATABASE_URL`, marcada como *Sensitive*.

La conexión va cifrada con `sslmode=verify-full`. Además, como Vercel solo instala los paquetes de la raíz, `pg` está instalado también en el `package.json` de la raíz.

## Cambios en el código

**Al pasar a la base de datos:**

- **Services:** dejan de usar un array en memoria y hacen consultas SQL a Neon con `pool.query()`. Las funciones pasan a ser `async`, porque hay que esperar a la base de datos. Los datos del usuario nunca se meten dentro del SQL: se envían aparte con huecos (`$1`, `$2`…), que evitan la inyección SQL.
- **Controllers:** las funciones pasan a ser `async` y llevan `await` delante de cada llamada al service. Si Neon falla, Express 5 envía el error solo al `errorHandler`, que responde 500.
- **Frontend:** no cambió nada. La API respondía igual que antes, así que el cliente, los hooks y los componentes siguieron funcionando sin tocarlos.

**Al añadir la lista familiar:**

- **Base de datos:** la tabla `lists` y la columna `list_id` en `items` y `purchases`.
- **Backend:** `generateCode` crea los códigos; un service, un controller y unas rutas crean y comprueban listas; el middleware `loadList` traduce el código de la URL al `id` de la lista; y los services de productos y compras reciben `listId` y filtran con `WHERE list_id`.
- **Frontend:** el contexto `ListContext` guarda el código en el `localStorage` del navegador y crea la lista la primera vez; el cliente y los hooks usan el código en las rutas; y el componente `ListCode` muestra el código con los botones Compartir, Unirme a una lista y Crear lista nueva.

## Puntos a tener en cuenta

No ha surgido ningún error grave, porque he ido paso a paso con la IA y probando cada cambio. Aun así, hubo varios detalles que se resolvieron antes de que dieran problemas:

| Detalle | Solución |
|---|---|
| Una base de datos no garantiza el orden de las filas, y la lista podía cambiar de orden al marcar un producto | Columna `created_at` y `ORDER BY created_at` |
| Un id inventado (por ejemplo, `abc`) daba error 500 en PostgreSQL, porque no es un UUID válido | Comparar con `id::text`, así devuelve 404 como antes |
| El paquete `pg` avisaba de que `sslmode=require` será menos seguro en su próxima versión | Usar `sslmode=verify-full` |
| Vercel solo instala los paquetes de la raíz | Instalar `pg` también en la raíz |
| Producción usa la misma base de datos, y su código aún no sabía nada de listas | Crear `list_id` primero sin `NOT NULL`, y hacerlo obligatorio después de publicar el código nuevo |
| Alguien podría intentar modificar un producto de otra familia con su `id` | Filtrar siempre con `AND list_id`, así responde 404 |
| La página salía en blanco: un `import` tenía `listContext` en minúscula y Vite lo cargaba como otro archivo, con otro contexto | Escribir el nombre igual en todos los `import` (`ListContext`) |

## Pruebas

Probado con `Invoke-RestMethod` (crear, listar, modificar, id inexistente → 404, finalizar compra, historial y lista vacía → 400), en el navegador en local y en el despliegue Preview de Vercel. Los datos siguen ahí después de reiniciar el servidor.

Para la lista familiar, además: crear una lista, comprobar un código que no existe (404), ver que dos listas tienen productos e historiales