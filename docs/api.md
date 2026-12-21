# API de NoteCart

## Qué es y para qué sirve

Una API REST es el punto de comunicación entre el frontend y el backend. El usuario interactúa con el frontend, que hace peticiones al backend a través de la API; el backend las procesa y devuelve una respuesta en JSON. Es REST porque cada recurso tiene su URL (`/lists`, `/items`, `/purchases`) y el método HTTP indica la acción (GET, POST, PATCH, DELETE).

NoteCart la necesita porque el backend clasifica los productos por secciones, valida los datos y los guarda en un único sitio, compartido por todos los que usan la misma lista.

## Tecnologías

- **Node.js** con **Express 5**
- **TypeScript**
- **tsx** para ejecutar el servidor en desarrollo
- **pg** para conectar con la base de datos PostgreSQL (Neon)

## Cómo arrancarlo

Desde la carpeta `server/` (antes hay que crear `server/.env` con la URL de la base de datos; ver [database.md](database.md)):

```bash
npm install
npm run dev
```

El servidor escucha en `http://localhost:3000`. Todas las rutas empiezan por `/api/v1`.

## Arquitectura por capas

```
server/src/
├── index.ts          → arranca el servidor
├── app.ts            → monta la aplicación y asigna las rutas
├── routes/           → unen cada URL y método con su controlador
├── controllers/      → validan y responden
├── services/         → lógica y consultas a la base de datos
├── config/           → diccionario de secciones y conexión a la base de datos
├── utils/            → normalización de texto y generación de códigos
├── middlewares/      → búsqueda de la lista, rutas inexistentes y errores
└── types/            → tipos Item, Purchase e ItemChanges
```

El backend está organizado por capas, cada una con una sola responsabilidad. `app.ts` monta la aplicación y asigna cada grupo de rutas a su dirección. Las **routes** unen cada URL y método HTTP con su controlador. Los **controllers** reciben la petición, validan los datos, llaman al servicio y responden con el código de estado adecuado. Los **services** contienen la lógica y son los únicos que acceden a los datos. Gracias a esto, al pasar de guardar los datos en memoria a una base de datos, solo hubo que modificar los services.

## Almacenamiento de datos

Los datos se guardan en una base de datos **PostgreSQL en Neon**, así que no se pierden al reiniciar el servidor. Al principio se guardaban en memoria, en arrays dentro de los services, y se perdían en cada reinicio. El detalle está en [database.md](database.md).

## Listas compartidas

Cada lista tiene un **código** de 6 caracteres (letras y números, sin `0`, `O`, `1` ni `I` para que no se confundan), por ejemplo `VJC42K`. Los productos y las compras pertenecen a una lista, y sus rutas van **dentro** de ella: `/api/v1/lists/VJC42K/items`. A esto se le llama **ruta anidada**.

- El código se genera con `randomInt` de Node, que es seguro e imposible de predecir. Hay más de mil millones de combinaciones.
- El middleware **`loadList`** se ejecuta antes de los controllers de productos y compras. Busca la lista por su código y, si no existe, responde **404**. Si existe, guarda su `id` en `res.locals` para que lo usen los controllers.
- Todas las consultas filtran por la lista. Así, una familia no puede ver ni modificar los productos de otra, aunque conozca su `id`.
- El código no distingue mayúsculas: `vjc42k` funciona igual que `VJC42K`.

## Clasificación automática por secciones

Al crear un producto, el backend le asigna una sección automáticamente:

1. **Normaliza** el nombre y las palabras del diccionario: minúsculas, sin tildes y sin la «s» final de cada palabra. Así «PIÑAS» coincide con «piña».
2. **Busca** qué palabras del diccionario aparecen en el nombre.
3. **Gana la que aparece antes** en el nombre; si dos empiezan en la misma posición, gana la más larga. Así «Zumo de naranja» va a Bebidas y «Patatas fritas» a Snacks.
4. Si no hay ninguna coincidencia, la sección es **«Otros»**.
5. **Regla de las latas**: si la unidad es «latas», el producto va a «Latas y conservas», salvo que el diccionario diga Bebidas o Mascotas.

El texto normalizado solo se usa para comparar: el nombre se guarda tal como lo escribe el usuario.

**Secciones disponibles:** Fruta y verdura, Carne, Charcutería, Pescado y marisco, Lácteos y huevos, Panadería, Despensa, Latas y conservas, Salsas y especias, Desayuno y dulces, Snacks, Bebidas, Congelados, Limpieza y hogar, Higiene, Bebé, Mascotas y Otros.

## Endpoints

### Listas (`/api/v1/lists`)

| Método | Ruta | Qué hace |
|---|---|---|
| POST | `/api/v1/lists` | Crea una lista nueva |
| GET | `/api/v1/lists/:code` | Comprueba que existe una lista |

#### POST `/api/v1/lists`

Crea una lista vacía con un código nuevo. No necesita cuerpo. Se usa la primera vez que se abre la app y al pulsar «Crear lista nueva».

Respuesta **201**:

```json
{ "code": "VJC42K" }
```

#### GET `/api/v1/lists/:code`

Comprueba que existe una lista con ese código. Se usa al pulsar «Unirme a una lista».

Respuestas:
- **200**: `{ "code": "VJC42K" }`.
- **404**: «No existe ninguna lista con ese código.».

### Productos (`/api/v1/lists/:code/items`)

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/v1/lists/:code/items` | Devuelve los productos de la lista |
| POST | `/api/v1/lists/:code/items` | Crea un producto y lo clasifica |
| PATCH | `/api/v1/lists/:code/items/:id` | Modifica un producto |
| DELETE | `/api/v1/lists/:code/items/:id` | Borra un producto |

Todas estas rutas responden **404** con «No existe ninguna lista con ese código.» si el código no existe.

#### GET `/api/v1/lists/:code/items`

Devuelve todos los productos de la lista, en el orden en que se añadieron. Respuesta **200**:

```json
[
  {
    "id": "c190872e-f546-4c2b-8274-4c8a9c155c8a",
    "name": "Leche",
    "quantity": 6,
    "unit": "botellas",
    "section": "Lácteos y huevos",
    "important": false,
    "checked": false
  }
]
```

#### POST `/api/v1/lists/:code/items`

Crea un producto en la lista. El `id` y la `section` los pone el servidor; `important` y `checked` empiezan en `false`.

Cuerpo:

| Campo | Tipo | Obligatorio |
|---|---|---|
| `name` | texto | Sí |
| `quantity` | número mayor que 0 | No |
| `unit` | texto | No (si se envía, también hace falta `quantity`) |

```json
{ "name": "Sardinas", "quantity": 3, "unit": "latas" }
```

Respuestas:
- **201**: el producto creado, con su `id` y su sección.
- **400**: «El nombre es obligatorio.», «La cantidad debe ser un número mayor que 0.» o «Si hay unidad, también tiene que haber cantidad.».

#### PATCH `/api/v1/lists/:code/items/:id`

Modifica solo los campos que se envían.

Cuerpo (al menos uno):

| Campo | Tipo |
|---|---|
| `checked` | `true` / `false` |
| `important` | `true` / `false` |
| `section` | una de las secciones disponibles |

```json
{ "checked": true }
```

Respuestas:
- **200**: el producto actualizado.
- **400**: «No hay ningún cambio que hacer.», «El campo checked debe ser true o false.», «El campo important debe ser true o false.» o «Esa sección no existe.».
- **404**: «No se ha encontrado el producto.» (también si el producto existe pero es de otra lista).

#### DELETE `/api/v1/lists/:code/items/:id`

Borra un producto.

Respuestas:
- **204**: borrado, sin contenido.
- **404**: «No se ha encontrado el producto.» (también si es de otra lista).

### Compras (`/api/v1/lists/:code/purchases`)

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/v1/lists/:code/purchases` | Devuelve el historial de la lista |
| POST | `/api/v1/lists/:code/purchases` | Finaliza la compra actual |

#### GET `/api/v1/lists/:code/purchases`

Devuelve el historial de la lista, de la compra más reciente a la más antigua. Respuesta **200**.

#### POST `/api/v1/lists/:code/purchases`

Finaliza la compra: guarda todos los productos de la lista en el historial y vacía la lista. **La lista sigue existiendo con el mismo código.** No necesita cuerpo. Cada producto conserva su `checked`: `true` significa **comprado** y `false`, **no comprado**.

Respuestas:
- **201**: la compra creada.
- **400**: «La lista está vacía, no hay ninguna compra que guardar.».

```json
{
  "id": "5950c11c-b37b-4136-bff0-f53e91e8e350",
  "date": "2026-12-16T09:26:02.817Z",
  "items": [
    { "id": "830dc9cf-...", "name": "Leche", "section": "Lácteos y huevos", "important": false, "checked": true },
    { "id": "c8a04940-...", "name": "Pan", "section": "Panadería", "important": false, "checked": false }
  ]
}
```

## Códigos de estado

| Código | Significado | Cuándo lo usa NoteCart |
|---|---|---|
| **200** OK | Todo bien, y aquí tienes los datos | GET de una lista, de sus productos o de su historial; PATCH de un producto |
| **201** Created | Se ha creado algo nuevo | POST de una lista, de un producto o de una compra |
| **204** No Content | Hecho, y no hay nada que devolver | DELETE de un producto |
| **400** Bad Request | Lo que se envía está mal | Datos no válidos, sección inexistente, JSON roto, finalizar una lista vacía |
| **404** Not Found | Eso no existe | Un código de lista o un `id` que no existe, o una ruta que no existe |
| **500** Internal Server Error | Ha fallado el servidor | Cualquier error inesperado (por ejemplo, si no se puede conectar con la base de datos) |

## Formato de los errores

Todos los errores se devuelven en JSON con el mismo formato:

```json
{ "error": "Mensaje explicando qué ha fallado." }
```

Las rutas que no existen responden **404** con «Esta ruta no existe.», y un JSON mal escrito responde **400** con «El JSON enviado no es válido.». Los errores inesperados responden **500** con un mensaje genérico; el detalle solo se muestra en la terminal del servidor.