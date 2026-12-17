# Arquitectura de la aplicación

En este documento explico las decisiones de diseño de NoteCart: componentes, estado, API y flujo de datos.

## Páginas

| Página | Qué hace |
|---|---|
| **Inicio** | Añadir productos y ver la lista agrupada por secciones. Al final, el botón **A COMPRAR**. |
| **Compra** | Modo supermercado: barra de progreso («te faltan X productos»), productos para tachar, añadir algo olvidado y el botón **Finalizar compra**. |
| **Historial** | Compras anteriores, de la más reciente a la más antigua, con lo comprado y lo no comprado. |
| **404** | Página para rutas que no existen. |

La navegación es una **barra inferior con botones grandes**, más fácil de encontrar en el móvil para personas mayores que un menú lateral.

## Componentes principales

| Componente | Qué es | Dónde se usa |
|---|---|---|
| `Header` | Título y eslogan | Todas las páginas |
| `BottomNav` | Barra de navegación inferior | Todas las páginas |
| `ItemList` | La lista agrupada por secciones, con sus estados de carga y error | Inicio y Compra |
| `AddItemForm` | Tarjeta con la pregunta y el campo de texto | Inicio y Compra (para añadir algo olvidado durante la compra) |
| `SectionGroup` | Una sección con sus productos | Inicio y Compra |
| `ItemCard` | Un producto | Inicio y Compra |
| `ProgressBar` | Productos que faltan y barra de progreso | Compra |
| `PurchaseCard` | Una compra anterior | Historial |

### Componentes reutilizables

- **`SectionGroup`** e **`ItemCard`** se repiten muchas veces con datos distintos y se usan en dos páginas. El mismo `ItemCard` sirve para Inicio y para Compra gracias a sus **props** (por ejemplo, una prop que indica si se muestra el check para tachar).
- **`PurchaseCard`** se repite una vez por cada compra del historial.
- **`Header`** y **`BottomNav`** se comparten entre todas las páginas.

## Gestión del estado

| Dato | Quién lo usa | Dónde vive |
|---|---|---|
| Lista de productos | Inicio y Compra | **Estado global (Context)**, cargado desde la API |
| Texto del campo «¿Qué quieres comprar?» | Solo `AddItemForm` | **Estado local** (`useState`) |
| Productos que faltan y progreso | Solo `ProgressBar` | **Se calcula** a partir de la lista (`useMemo`) |
| Historial de compras | Solo la página Historial | Hook propio de la página (`usePurchases`), cargado desde la API |

Decisiones:

- El estado global se usa solo para lo que se comparte entre páginas, para que Inicio y Compra muestren siempre los mismos productos.
- Lo que se puede calcular no se guarda, para evitar datos desincronizados.
- Que un producto esté cogido (`checked`) es un dato del producto y se guarda en el servidor. Así no se pierde si se cierra la app en mitad de la compra.

## API REST

Todas las rutas usan sustantivos en plural, sin verbos; la acción la indica el verbo HTTP.

### Productos: `/api/v1/items`

| Funcionalidad | Verbo | Ruta | Respuesta correcta |
|---|---|---|---|
| Ver la lista | `GET` | `/api/v1/items` | 200 + lista de productos |
| Añadir un producto | `POST` | `/api/v1/items` | 201 + producto creado |
| Marcar como importante, cambiar la sección o marcar como cogido | `PATCH` | `/api/v1/items/:id` | 200 + producto actualizado |
| Borrar un producto | `DELETE` | `/api/v1/items/:id` | 204 (sin contenido) |

- Al **añadir**, se envía el nombre y, si se quiere, la cantidad y la unidad: `{ "name": "leche", "quantity": 6, "unit": "botellas" }`. El servidor asigna la sección automáticamente con un diccionario producto → sección; si no conoce el producto, lo pone en «Otros». Con la unidad «latas», el producto va a «Latas y conservas» (salvo bebidas y comida de mascotas).
- Un solo **`PATCH`** cubre las tres modificaciones; solo cambia el campo que se envía: `{ "important": true }`, `{ "section": "Lácteos y huevos" }` o `{ "checked": true }`. Se usa PATCH porque modifica parte del producto, no lo reemplaza entero.

### Compras: `/api/v1/purchases`

| Funcionalidad | Verbo | Ruta | Respuesta correcta |
|---|---|---|---|
| Ver el historial | `GET` | `/api/v1/purchases` | 200 + lista de compras |
| Finalizar la compra | `POST` | `/api/v1/purchases` | 201 + compra creada |

Al **finalizar la compra**, el servidor coge los productos de la lista actual, crea una compra con la fecha y la hora, la guarda al principio del historial y vacía la lista actual. Cada producto conserva su `checked`: `true` es comprado y `false`, no comprado.

### Errores

| Código | Cuándo |
|---|---|
| 400 | Datos incorrectos (por ejemplo, un nombre vacío o una sección que no existe), un JSON mal escrito o finalizar una compra con la lista vacía |
| 404 | El producto con ese `id` no existe, o la ruta no existe |
| 500 | Error inesperado del servidor |

## Contratos de datos

Tipos de TypeScript que usan igual el backend y el frontend (los de envío, `NewItem` e `ItemChanges`, y el de error, `ApiErrorResponse`, están en [api-client.md](api-client.md)):

### `Item` (un producto)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `string` | Identificador del producto |
| `name` | `string` | Nombre escrito por el usuario |
| `quantity` | `number` (opcional) | Cantidad, por ejemplo 6 |
| `unit` | `string` (opcional) | Unidad, por ejemplo «botellas» |
| `section` | `string` | Sección del supermercado |
| `important` | `boolean` | Si está marcado como importante |
| `checked` | `boolean` | Si ya está cogido |


Ejemplo de respuesta de `POST /api/v1/items`:

```json
{
  "id": "a1b2c3",
  "name": "leche",
  "section": "Lácteos y huevos",
  "important": false,
  "checked": false
}
```

### `Purchase` (una compra del historial)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `string` | Identificador de la compra |
| `date` | `string` | Fecha en que se finalizó |
| `items` | `Item[]` | Productos de esa compra |

## Datos en el servidor y en el cliente

- **Servidor:** los productos de la lista actual y las compras del historial. Se guardan en memoria (sin base de datos), así que se pierden al reiniciar el servidor. El servidor es la **única fuente de verdad** para estos datos.
- **Solo cliente:** el texto que se escribe en el campo y los valores calculados, como el progreso de la compra.

## Flujo de datos

```
┌────────────────────────┐        HTTP (JSON)        ┌────────────────────────────┐
│  Frontend (React)      │ ───────────────────────►  │  Backend (Express)         │
│                        │                           │                            │
│  Páginas y componentes │                           │  routes                    │
│          │             │                           │    ↓                       │
│  Context (lista)       │                           │  controllers               │
│          │             │                           │    ↓                       │
│  src/api/client.ts     │ ◄───────────────────────  │  services (clasificación)  │
│  (cliente tipado)      │      respuesta (JSON)     │    ↓                       │
└────────────────────────┘                           │  datos en memoria          │
                                                     └────────────────────────────┘
```

1. El usuario hace algo en una página (por ejemplo, añade «leche»).
2. El componente llama al cliente de la API (`src/api/client.ts`), que hace la petición HTTP.
3. En el backend, la **ruta** dirige la petición al **controlador**, que valida los datos y llama al **servicio**.
4. El servicio aplica la lógica (por ejemplo, clasifica «leche» en «Lácteos») y guarda el dato en memoria.
5. La respuesta vuelve al frontend, que actualiza el Context, y la interfaz se vuelve a pintar con los datos nuevos.

## Funcionalidades por página

**Inicio (`/`)** — preparar la lista en casa:

- **Añadir productos** con nombre y, opcionalmente, cantidad y unidad. El backend los clasifica automáticamente en su sección.
- Ver la lista **agrupada por secciones** del supermercado.
- **Marcar como importante**: la tarjeta se resalta en amarillo.
- **Cambiar de sección** con un desplegable, por si la clasificación automática no acierta.
- **Borrar** un producto, con confirmación previa.
- Botón **«A COMPRAR»** para ir a la página Compra.

**Compra (`/shopping`)** — usar la lista dentro de la tienda. Aquí no se edita: solo se compra.

- **Barra de progreso**: «Te faltan X productos» o «¡Ya lo tienes todo!».
- **Tachar** cada producto al cogerlo.
- **Añadir** algo que se haya olvidado. El formulario está debajo de la lista, porque en la tienda lo principal es tachar.
- **Finalizar compra** (al final de la página, para no pulsarlo sin querer):
  1. Pide confirmación y avisa si quedan productos sin tachar.
  2. Guarda la compra en el historial: lo tachado como **comprado** y lo no tachado como **no comprado**.
  3. Vacía la lista para la siguiente compra.
  4. Lleva a la página Historial.

**Historial (`/history`)** — las compras terminadas, de la más reciente a la más antigua. Cada tarjeta muestra:

- La **fecha** de la compra y un resumen, por ejemplo «2 de 3 productos comprados».
- Los productos en dos bloques: **Comprado** (✓, verde) y **No comprado** (✗, rojo). Se usan símbolos y títulos además del color, para quien no distinga bien los colores.

Sirve para recordar lo que se quedó sin comprar y tenerlo en cuenta al preparar la siguiente lista.