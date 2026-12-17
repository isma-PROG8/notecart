# Hooks

Los hooks son funciones de React cuyo nombre empieza por `use`. Permiten a un componente (que es una función y se vuelve a ejecutar en cada render) recordar datos y reaccionar a lo que pasa. Se llaman siempre al principio del componente, nunca dentro de un `if` o de un bucle.

## `useState`

`useState` sirve para guardar un dato que cambia y que el componente debe recordar entre un render y otro. Devuelve dos cosas: el valor actual y una función para cambiarlo. Cada vez que se llama a esa función, React vuelve a pintar el componente con el valor nuevo. Es parecido a un atributo con su setter en Java, pero al cambiarlo se actualiza la pantalla.

En NoteCart lo usamos en `useItems` para los **tres estados de red** de la lista:

```ts
const [items, setItems] = useState<Item[]>([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState<string | null>(null)
```

- `items`: la lista de productos. Empieza vacía hasta que responde el servidor.
- `loading`: si está cargando. Empieza en `true`, porque se carga nada más abrir la app.
- `error`: el mensaje de error, o `null` si no ha fallado nada.

También lo usamos en los componentes para datos que solo necesitan ellos, como los campos del formulario o el estado `saving` mientras se añade un producto.

## `useEffect`

`useEffect` sirve para ejecutar código después de que el componente se pinta, para tareas «de fuera» de React como pedir datos a un servidor. En NoteCart lo usamos en `useItems` para cargar la lista desde la API al abrir la app:

```ts
useEffect(function () {
  loadItems()
}, [loadItems])
```

`loadItems` pide la lista con `getItems()` (de `src/api/client.ts`). Mientras espera, la app muestra «Cargando tu lista...»; si va bien, guarda los productos; si falla, guarda el mensaje de error. En los dos casos `loading` pasa a `false`.

El segundo parámetro es la lista de dependencias: el efecto se vuelve a ejecutar si alguna cambia. Como `loadItems` está en un `useCallback` sin dependencias, no cambia nunca y el efecto se ejecuta una sola vez. Sin la lista, se ejecutaría después de cada render y provocaría un bucle infinito.

También lo usamos en `ScrollToTop`, con la ruta como dependencia, para subir al principio de la página cada vez que se cambia de página.

## `useMemo`

`useMemo` sirve para recordar el resultado de un cálculo, como una caché, para no repetirlo desde cero en cada render. Solo lo vuelve a calcular cuando cambia alguna de sus dependencias.

En NoteCart lo usamos para dos cálculos que dependen de la lista (`[items]`):

- en `ItemList`, agrupar los productos por sección (con la función `groupBySection`),
- en `ShoppingPage`, contar cuántos productos están cogidos, para la barra de progreso.

```ts
const groups = useMemo(function () {
  return groupBySection(items)
}, [items])
```

Si React repinta por otro motivo y la lista no ha cambiado, reutiliza los resultados guardados.

## `useCallback`

`useCallback` es parecido a `useMemo`, pero en vez de recordar el resultado de un cálculo, recuerda una función. Sin él, la función se crearía de nuevo en cada render, y React la consideraría distinta aunque haga lo mismo.

En NoteCart, todas las funciones de `useItems` van dentro de `useCallback`. Por ejemplo, `toggleChecked`, que marca o desmarca un producto como cogido y lo guarda en el servidor:

```ts
const toggleChecked = useCallback(async function (id: string) {
  const item = items.find(function (currentItem) {
    return currentItem.id === id
  })

  if (item === undefined) {
    return
  }

  try {
    const updatedItem = await updateItem(id, { checked: !item.checked })

    setItems(function (currentItems) {
      return currentItems.map(function (currentItem) {
        if (currentItem.id === id) {
          return updatedItem
        }
        return currentItem
      })
    })
  } catch (err) {
    if (err instanceof Error) {
      setError(err.message)
    }
  }
}, [items])
```

Su lista de dependencias es `[items]`, porque busca el producto en la lista para saber cómo está ahora. Las funciones que no leen la lista, como `removeItem` o `changeSection`, llevan `[]`.

## Custom hook: `useItems`

Un custom hook es un hook creado por nosotros: una función cuyo nombre empieza por `use` y que dentro usa otros hooks de React. Sirve para sacar la lógica de los componentes y reutilizarla.

`useItems` (en `src/hooks/useItems.ts`) junta `useState`, `useEffect` y `useCallback`, y devuelve la lista, sus estados y sus acciones:

| Devuelve | Para qué |
|---|---|
| `items`, `loading`, `error` | Los tres estados de red de la lista |
| `retry` | Volver a pedir la lista (botón «Reintentar») |
| `addItem` | Crear un producto; el servidor lo clasifica |
| `toggleChecked` | Tachar o destachar |
| `toggleImportant` | Marcar o desmarcar como importante |
| `changeSection` | Cambiar de sección |
| `removeItem` | Borrar un producto |
| `finishShopping` | Finalizar la compra y vaciar la lista |

Todas las acciones siguen el mismo patrón: piden el cambio al backend a través de `src/api/client.ts` y, cuando el servidor confirma, actualizan la pantalla con lo que devuelve. Así el backend es la **única fuente de verdad**.

Lo creamos en vez de poner todo en los componentes por tres motivos:

- **Separar la lógica de la interfaz:** el hook sabe dónde están los datos y cómo se modifican; los componentes solo los muestran y llaman a sus funciones.
- **Reutilizarlo:** las páginas Inicio y Compra necesitan la misma lista y las mismas funciones (a través del Context).
- **Cambiar el origen de los datos sin tocar los componentes:** al principio usaba datos de ejemplo; al conectar la API solo cambió el interior del hook.

Es parecido a un servicio en Java: los controladores lo usan sin saber si los datos vienen de una lista en memoria o de una base de datos.

## Custom hook: `usePurchases`

`usePurchases` (en `src/hooks/usePurchases.ts`) hace lo mismo que la parte de carga de `useItems`, pero para el historial: devuelve `purchases`, `loading`, `error` y `retry`, y carga las compras con `getPurchases()`.

No va en el Context porque solo lo usa la página Historial. Además, así el historial se vuelve a pedir cada vez que se entra en la página, y una compra recién terminada aparece enseguida.
