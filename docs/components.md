# Componentes

## Qué es un componente

Un componente es una función que devuelve una parte de la interfaz (JSX). Es una pieza reutilizable: se crea una vez y se puede usar en varias páginas o repetir muchas veces. Cada componente va en su propio archivo y lleva sus estilos con clases de Tailwind. Se parecen a las clases de Java: definen cómo es algo y luego se usan las veces que haga falta.

## Props

Las props son los datos que un componente recibe desde fuera, como los parámetros de un constructor en Java. Gracias a ellas el mismo componente muestra cosas distintas: `ItemCard` pinta la leche en blanco y el pan en amarillo según el producto que recibe. Las props son de solo lectura: el componente las usa pero no las modifica.

Con TypeScript, las props se tipan con una interface que va en el mismo archivo del componente (por ejemplo, `ItemCardProps`), porque solo la usa ese componente. Los tipos de datos que se usan en muchos sitios (`Item`, `Purchase`…) van aparte, en `src/types/index.ts`.

## Composición

La composición consiste en construir componentes más grandes usando otros más pequeños dentro de ellos, como cajas dentro de cajas. Por ejemplo, `SectionGroup` no pinta los productos por sí mismo: dentro usa un `ItemCard` por cada producto de la sección. A su vez, `ItemList` usa varios `SectionGroup`, y la página usa `ItemList`. Así, cada componente hace una sola cosa y se pueden combinar. Es parecido a la composición en Java, cuando una clase tiene como atributos objetos de otras clases.

```
Página (Inicio o Compra)
├── ProgressBar (solo en Compra)
├── ItemList
│   └── SectionGroup (una por sección)
│       └── ItemCard (uno por producto)
└── AddItemForm
```

## Componentes de NoteCart

### `Header`

Cabecera con el título **NoteCart** y el eslogan. Se muestra en todas las páginas.

- **Props:** ninguna.

### `BottomNav`

Barra fija abajo con tres botones grandes: 🏠 Inicio, 🛒 Compra y 📋 Historial. Usa `NavLink`, que marca en azul y negrita la página abierta. Está pensada para el móvil: es donde llega el pulgar.

- **Props:** ninguna.

### `ScrollToTop`

No pinta nada (devuelve `null`). Cada vez que cambia la ruta, sube la página al principio con `window.scrollTo(0, 0)`. Sin él, al cambiar de página con la ventana bajada, la nueva se abría a media altura.

- **Props:** ninguna.

### `ItemCard`

Un producto de la lista. Si es importante, se destaca con fondo amarillo y borde. Si está cogido, aparece tachado y en gris. Si tiene cantidad, la muestra junto al nombre (por ejemplo, «Leche · 6 botellas»).

| Prop | Tipo | Descripción |
|---|---|---|
| `item` | `Item` | El producto que se muestra |
| `showCheck` | `boolean` | `true` en Compra (casilla para tachar), `false` en Inicio (botones de edición) |

- **En Compra:** solo la casilla para tacharlo.
- **En Inicio:** un desplegable para cambiar de sección, el botón **☆ / ★ Importante** y el botón **Borrar**, que pide confirmación antes de borrar.
- En el móvil, los controles bajan debajo del nombre (`flex-wrap`).
- Las acciones las coge directamente del Context.

```tsx
<ItemCard item={leche} showCheck={false} />
```

### `SectionGroup`

Una sección del supermercado con su título (en verde) y sus productos. Usa `ItemCard` por dentro.

| Prop | Tipo | Descripción |
|---|---|---|
| `title` | `string` | Nombre de la sección, por ejemplo «Lácteos y huevos» |
| `items` | `Item[]` | Productos de esa sección |
| `showCheck` | `boolean` | Se pasa a cada `ItemCard` |

```tsx
<SectionGroup title="Lácteos y huevos" items={lacteos} showCheck={false} />
```

### `ItemList`

La lista completa, compartida por Inicio y Compra. Lee del Context la lista y sus estados, y muestra, por este orden:

1. «Cargando tu lista...» mientras carga.
2. El error en rojo y el botón **Reintentar** si la petición falla.
3. «Tu lista está vacía.» si no hay productos.
4. Un `SectionGroup` por sección, **ordenadas como el supermercado** (según la lista `SECTIONS`).

| Prop | Tipo | Descripción |
|---|---|---|
| `showCheck` | `boolean` | Se pasa a cada `SectionGroup` |

### `ProgressBar`

Muestra cuántos productos faltan («Te faltan 3 productos», «Te falta 1 producto») y una barra que se va llenando al tacharlos. Cuando están todos, muestra «¡Ya lo tienes todo!». Lo que falta y el porcentaje se calculan a partir de las props; no se guardan.

| Prop | Tipo | Descripción |
|---|---|---|
| `total` | `number` | Número total de productos |
| `done` | `number` | Número de productos cogidos |

```tsx
<ProgressBar total={4} done={1} />
```

### `AddItemForm`

El formulario «¿Qué quieres comprar?», con nombre, cantidad y unidad. Está en Inicio y en Compra. Se explica en detalle en [forms.md](forms.md).

- **Props:** ninguna (coge `addItem` del Context).

### `PurchaseCard`

Una compra del historial:

- La fecha y la hora formateadas (por ejemplo, «jueves, 17 de diciembre de 2026, 12:09»), con `formatDate`.
- Un resumen: «2 de 3 productos comprados».
- Los productos en dos bloques: **Comprado** (✓, verde) y **No comprado** (✗, rojo), según su `checked`.

| Prop | Tipo | Descripción |
|---|---|---|
| `purchase` | `Purchase` | La compra que se muestra |

```tsx
<PurchaseCard purchase={compra} />
```

## Componentes reutilizables

- `ItemList`, `SectionGroup` e `ItemCard` se usan en dos páginas (Inicio y Compra), y los dos últimos se repiten muchas veces con datos distintos.
- `AddItemForm` está en Inicio y en Compra.
- `PurchaseCard` se repite una vez por cada compra del historial.
- `Header`, `BottomNav` y `ScrollToTop` se comparten entre todas las páginas.
