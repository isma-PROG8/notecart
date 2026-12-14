# Arquitectura de la aplicación

En este documento explico las decisiones de diseño de NoteCart: componentes, estado, API y flujo de datos.

## Páginas

| Página | Qué hace |
|---|---|
| **Inicio** | Añadir productos y ver la lista agrupada por secciones. Al final, el botón **A COMPRAR**. |
| **Compra** | Modo supermercado: barra de progreso («te faltan X productos»), productos para tachar y el botón **Ya he hecho la compra**. |
| **Historial** | Compras anteriores, de la más reciente a la más antigua. |
| **404** | Página para rutas que no existen. |

La navegación es una **barra inferior con botones grandes**, más fácil de encontrar en el móvil para personas mayores que un menú lateral.

## Componentes principales

| Componente | Qué es | Dónde se usa |
|---|---|---|
| `Header` | Título y eslogan | Todas las páginas |
| `BottomNav` | Barra de navegación inferior | Todas las páginas |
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
| Historial de compras | Solo la página Historial | **Estado local** de la página, cargado desde la API |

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

- Al **añadir**, solo se envía el nombre: `{ "name": "leche" }`. El servidor asigna la sección automáticamente con un diccionario producto → sección; si no conoce el producto, lo pone en «Otros».
- Un solo **`PATCH`** cubre las tres modificaciones; solo cambia el campo que se envía: `{ "important": true }`, `{ "section": "Lácteos" }` o `{ "checked": true }`. Se usa PATCH porque modifica parte del producto, no lo reemplaza entero.

### Compras: `/api/v1/purchases`

| Funcionalidad | Verbo | Ruta | Respuesta correcta |
|---|---|---|---|
| Ver el historial | `GET` | `/api/v1/purchases` | 200 + lista de compras |
| Finalizar la compra | `POST` | `/api/v1/purchases` | 201 + compra creada |

Al **finalizar la compra**, el servidor coge los productos de la lista actual, crea una compra con la fecha de hoy, la guarda en el historial y vacía la lista actual.

### Errores

| Código | Cuándo |
|---|---|
| 400 | Datos incorrectos (por ejemplo, un nombre vacío) o finalizar una compra con la lista vacía |
| 404 | El producto con ese `id` no existe |
| 500 | Error inesperado del servidor |

## Contratos de datos

Tipos de TypeScript compartidos entre el backend y el frontend:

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
  "section": "Lácteos",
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