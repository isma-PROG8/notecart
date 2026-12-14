# Componentes

## Qué es un componente

Un componente es una función que devuelve una parte de la interfaz (JSX). Es una pieza reutilizable: se crea una vez y se puede usar en varias páginas o repetir muchas veces. Cada componente va en su propio archivo y lleva sus estilos con clases de Tailwind. Se parecen a las clases de Java: definen cómo es algo y luego se usan las veces que haga falta.

## Props

Las props son los datos que un componente recibe desde fuera, como los parámetros de un constructor en Java. Gracias a ellas el mismo componente muestra cosas distintas: `ItemCard` pinta la leche en blanco y el pan en amarillo según el producto que recibe. Las props son de solo lectura: el componente las usa pero no las modifica.

Con TypeScript, las props se tipan con una interface que va en el mismo archivo del componente (por ejemplo, `ItemCardProps`), porque solo la usa ese componente. Los tipos de datos que se usan en muchos sitios (`Item` y `Purchase`) van aparte, en `src/types/index.ts`.

## Composición

La composición consiste en construir componentes más grandes usando otros más pequeños dentro de ellos, como cajas dentro de cajas. Por ejemplo, `SectionGroup` no pinta los productos por sí mismo: dentro usa un `ItemCard` por cada producto de la sección. A su vez, la página usa varios `SectionGroup`. Así, cada componente hace una sola cosa y se pueden combinar. Es parecido a la composición en Java, cuando una clase tiene como atributos objetos de otras clases.

```
Página
├── Header
├── ProgressBar
└── SectionGroup (una por sección)
    └── ItemCard (uno por producto)
```

## Componentes de NoteCart

### `Header`

Cabecera con el título **NoteCart** y el eslogan. Se muestra en todas las páginas.

- **Props:** ninguna.

### `ItemCard`

Un producto de la lista. Si es importante, se destaca con fondo amarillo y borde. Si está cogido, aparece tachado y en gris. Si tiene cantidad, la muestra junto al nombre (por ejemplo, «Leche · 6 botellas»).

| Prop | Tipo | Descripción |
|---|---|---|
| `item` | `Item` | El producto que se muestra |
| `showCheck` | `boolean` | Si se muestra la casilla para tacharlo (`true` en Compra, `false` en Inicio) |

```tsx
<ItemCard item={leche} showCheck={false} />
```

### `SectionGroup`

Una sección del supermercado con su título (en verde) y sus productos. Usa `ItemCard` por dentro.

| Prop | Tipo | Descripción |
|---|---|---|
| `title` | `string` | Nombre de la sección, por ejemplo «Lácteos» |
| `items` | `Item[]` | Productos de esa sección |
| `showCheck` | `boolean` | Se pasa a cada `ItemCard` |

```tsx
<SectionGroup title="Lácteos" items={lacteos} showCheck={false} />
```

### `ProgressBar`

Muestra cuántos productos faltan («Te faltan 3 productos») y una barra que se va llenando al tacharlos. Cuando están todos, muestra «¡Ya lo tienes todo!». Lo que falta y el porcentaje se calculan a partir de las props; no se guardan.

| Prop | Tipo | Descripción |
|---|---|---|
| `total` | `number` | Número total de productos |
| `done` | `number` | Número de productos cogidos |

```tsx
<ProgressBar total={4} done={1} />
```

### `PurchaseCard`

Una compra del historial: la fecha formateada (por ejemplo, «lunes, 14 de diciembre de 2026»), cuántos productos tenía y la lista de productos.

| Prop | Tipo | Descripción |
|---|---|---|
| `purchase` | `Purchase` | La compra que se muestra |

```tsx
<PurchaseCard purchase={compra} />
```

La fecha se formatea con la función `formatDate`, de `src/utils/formatDate.ts`.

## Componentes reutilizables

- `ItemCard` y `SectionGroup` se repiten muchas veces con datos distintos y se usan en dos páginas (Inicio y Compra).
- `PurchaseCard` se repite una vez por cada compra del historial.
- `Header` se comparte entre todas las páginas.

## Pendientes

Los componentes `BottomNav` (barra de navegación) y `AddItemForm` (formulario para añadir productos) se crearán en las partes de rutas y de formularios.