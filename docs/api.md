# API de NoteCart

## Qué es y para qué sirve

Una API REST es el punto de comunicación entre el frontend y el backend. El usuario interactúa con el frontend, que hace peticiones al backend a través de la API; el backend las procesa y devuelve una respuesta en JSON. Es REST porque cada recurso tiene su URL (`/items`, `/purchases`) y el método HTTP indica la acción (GET, POST, PATCH, DELETE).

NoteCart la necesita porque el backend clasifica los productos por secciones, valida los datos y los guarda en un único sitio.

## Tecnologías

- **Node.js** con **Express 5**
- **TypeScript**
- **tsx** para ejecutar el servidor en desarrollo

## Cómo arrancarlo

Desde la carpeta `server/`:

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
├── services/         → lógica y datos
├── config/           → diccionario de secciones
├── utils/            → normalización de texto
├── middlewares/      → manejo de rutas inexistentes y errores
└── types/            → tipos Item, Purchase e ItemChanges
```

El backend está organizado por capas, cada una con una sola responsabilidad. `app.ts` monta la aplicación y asigna cada grupo de rutas a su dirección. Las **routes** unen cada URL y método HTTP con su controlador. Los **controllers** reciben la petición, validan los datos, llaman al servicio y responden con el código de estado adecuado. Los **services** contienen la lógica y son los únicos que acceden a los datos. Así, si cambia la forma de guardar los datos (por ejemplo, al pasar a una base de datos), solo hay que modificar los services.

## Almacenamiento de datos

Por ahora, los datos se guardan **en memoria**, en arrays dentro de los services. Es la forma más sencilla de centrarse en el diseño de la API y de las capas, pero tiene una limitación: **si el servidor se reinicia, se pierden la lista y el historial**. En la siguiente fase se sustituirá por una base de datos PostgreSQL en la nube (Neon). Gracias a la arquitectura por capas, ese cambio solo afectará a los services.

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

### Productos (`/api/v1/items`)

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/v1/items` | Devuelve la lista de productos |
| POST | `/api/v1/items` | Crea un producto y lo clasifica |
| PATCH | `/api/v1/items/:id` | Modifica un producto |
| DELETE | `/api/v1/items/:id` | Borra un producto |

#### GET `/api/v1/items`

Devuelve todos los productos de la lista. Respuesta **200**:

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

#### POST `/api/v1/items`

Crea un producto. El `id` y la `section` los pone el servidor; `important` y `checked` empiezan en `false`.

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

#### PATCH `/api/v1/items/:id`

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
- **404**: «No se ha encontrado el producto.».

#### DELETE `/api/v1/items/:id`

Borra un producto.

Respuestas:
- **204**: borrado, sin contenido.
- **404**: «No se ha encontrado el producto.».

### Compras (`/api/v1/purchases`)

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/v1/purchases` | Devuelve el historial de compras |
| POST | `/api/v1/purchases` | Finaliza la compra actual |

#### GET `/api/v1/purchases`

Devuelve el historial, de la compra más reciente a la más antigua. Respuesta **200**.

#### POST `/api/v1/purchases`

Finaliza la compra: guarda todos los productos de la lista en el historial y vacía la lista. No necesita cuerpo. Cada producto conserva su `checked`: `true` significa **comprado** y `false`, **no comprado**.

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
| **200** OK | Todo bien, y aquí tienes los datos | GET de la lista o del historial, PATCH de un producto |
| **201** Created | Se ha creado algo nuevo | POST de un producto o de una compra |
| **204** No Content | Hecho, y no hay nada que devolver | DELETE de un producto |
| **400** Bad Request | Lo que se envía está mal | Datos no válidos, sección inexistente, JSON roto, finalizar una lista vacía |
| **404** Not Found | Eso no existe | Un `id` que no existe o una ruta que no existe |
| **500** Internal Server Error | Ha fallado el servidor | Cualquier error inesperado |

## Formato de los errores

Todos los errores se devuelven en JSON con el mismo formato:

```json
{ "error": "Mensaje explicando qué ha fallado." }
```

Las rutas que no existen responden **404** con «Esta ruta no existe.», y un JSON mal escrito responde **400** con «El JSON enviado no es válido.». Los errores inesperados responden **500** con un mensaje genérico; el detalle solo se muestra en la terminal del servidor.