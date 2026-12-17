# Rutas y navegación

## Para qué sirve React Router

React Router permite tener varias páginas en la app y cambiar entre ellas sin recargar, pulsando botones en vez de escribir la dirección en la barra del navegador. Muestra una página u otra según la dirección (`/`, `/shopping`, `/history`).

La diferencia entre `Link` y un enlace normal `<a href>` es que `<a href>` hace que el navegador recargue la página entera: la app vuelve a empezar desde cero y se pierde el estado (por ejemplo, los productos tachados). `Link` cambia de página al instante, sin recargar, y se mantiene el estado de la app. Por eso, al pasar de Compra a Inicio con los botones, los productos siguen tachados.

## Estructura de rutas

| Ruta | Página | Componente | Qué muestra |
|---|---|---|---|
| `/` | Inicio | `HomePage` | La lista agrupada por secciones, sin casillas, y el botón **A COMPRAR** |
| `/shopping` | Compra | `ShoppingPage` | La barra de progreso y la lista con casillas para tachar |
| `/history` | Historial | `HistoryPage` | Las compras anteriores |
| `*` | 404 | `NotFoundPage` | Aviso de que la página no existe y enlace para volver al inicio |

Las rutas están en inglés, como el código. Los textos que ve el usuario están en español.

## Configuración

### `BrowserRouter` (en `src/main.tsx`)

Envuelve toda la aplicación y vigila la dirección del navegador. Todo lo que use rutas o enlaces tiene que estar dentro de él.

```tsx
<BrowserRouter>
  <ItemsProvider>
    <App />
  </ItemsProvider>
</BrowserRouter>
```

### `Routes` y `Route` (en `src/App.tsx`)

`Routes` mira la dirección actual y muestra la primera `Route` que coincide. La ruta `*` significa «cualquier otra» y va la última, para mostrar la página 404.

```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/shopping" element={<ShoppingPage />} />
  <Route path="/history" element={<HistoryPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

`Header` y `BottomNav` están fuera de `Routes`, así que se ven en todas las páginas.

## Navegación entre páginas

### `BottomNav`

Barra fija en la parte de abajo de la pantalla, con tres botones grandes (icono y texto): 🏠 Inicio, 🛒 Compra y 📋 Historial. Es más fácil de encontrar en el móvil para personas mayores que un menú lateral.

Usa `NavLink`, un `Link` que sabe si su página es la que se está viendo. El botón de la página actual se muestra en azul y negrita, para que el usuario sepa dónde está. El enlace de Inicio lleva la propiedad `end` para que solo se marque en `/` exacto y no en todas las páginas.

### Botón A COMPRAR

En Inicio, un `Link` con aspecto de botón grande que lleva a `/shopping`, la pantalla Compra.

### Finalizar compra

Al finalizar la compra, la página Compra usa el hook `useNavigate` de React Router para llevar al usuario al **Historial** desde el código, sin que pulse ningún enlace.

### Volver arriba al cambiar de página

El componente `ScrollToTop`, en `App.tsx`, sube la ventana al principio cada vez que cambia la ruta. Sin él, al pulsar «A COMPRAR» con la página bajada, Compra se abría a media altura.

### Página 404

Si se entra en una dirección que no existe (por ejemplo, `/hola`), se muestra la página 404 con un enlace para volver al inicio, en vez de una pantalla en blanco.

## Componente compartido: `ItemList`

Inicio y Compra muestran la misma lista agrupada por secciones. Para no repetir código, las dos usan el componente `ItemList`, que lee la lista del contexto, muestra «Cargando tu lista...» mientras carga, el error con el botón «Reintentar» si falla la conexión, o «Tu lista está vacía.» si no hay productos, y pinta un `SectionGroup` por cada sección. Su prop `showCheck` indica si se muestran las casillas (`false` en Inicio, `true` en Compra).