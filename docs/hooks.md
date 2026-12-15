# Hooks

Los hooks son funciones de React cuyo nombre empieza por `use`. Permiten a un componente (que es una función y se vuelve a ejecutar en cada render) recordar datos y reaccionar a lo que pasa. Se llaman siempre al principio del componente, nunca dentro de un `if` o de un bucle.

## `useState`

`useState` sirve para guardar un dato que cambia y que el componente debe recordar entre un render y otro. Devuelve dos cosas: el valor actual y una función para cambiarlo. Cada vez que se llama a esa función, React vuelve a pintar el componente con el valor nuevo. Es parecido a un atributo con su setter en Java, pero al cambiarlo se actualiza la pantalla.

En NoteCart lo usamos en `useItems` para guardar la lista de productos (`items`, que empieza vacía) y el estado de carga (`loading`, que empieza en `true`).

```ts
const [items, setItems] = useState<Item[]>([])
const [loading, setLoading] = useState(true)
```

## `useEffect`

`useEffect` sirve para ejecutar código después de que el componente se pinta, para tareas como cargar datos. En NoteCart lo usamos en `useItems` para cargar la lista de productos al abrir la app (por ahora con datos de ejemplo y un `setTimeout` que simula la espera; más adelante, llamando a la API). Mientras carga, `loading` está en `true` y la app muestra «Cargando tu lista...»; al terminar, se guardan los productos y `loading` pasa a `false`.

El segundo parámetro, `[]`, es la lista de dependencias. Vacía significa que el efecto se ejecuta una sola vez, al aparecer el componente. Sin ella se ejecutaría después de cada render y provocaría un bucle infinito.

```ts
useEffect(function () {
  setTimeout(function () {
    setItems(sampleItems)
    setLoading(false)
  }, 500)
}, [])
```

## `useMemo`

`useMemo` sirve para recordar el resultado de un cálculo, como una caché, para no repetirlo desde cero en cada render. Solo lo vuelve a calcular cuando cambia alguna de sus dependencias, que se indican en el segundo parámetro.

En NoteCart lo usamos en `App` para dos cálculos que dependen de la lista (`[items]`):

- agrupar los productos por sección (con la función `groupBySection`),
- contar cuántos productos están cogidos, para la barra de progreso.

Si React repinta por otro motivo y la lista no ha cambiado, reutiliza los resultados guardados. Cuando se marca un producto, la lista cambia y se recalculan.

```ts
const groups = useMemo(function () {
  return groupBySection(items)
}, [items])
```

## `useCallback`

`useCallback` es parecido a `useMemo`, pero en vez de recordar el resultado de un cálculo, recuerda una función. Sin él, la función se crearía de nuevo en cada render, y React la consideraría distinta aunque haga lo mismo, lo que puede provocar repintados innecesarios de los componentes que la reciben por props.

En NoteCart lo usamos en `useItems` para la función `toggleChecked`, que marca o desmarca un producto como cogido. Esa función se pasa de `App` a cada `SectionGroup` y de ahí a cada `ItemCard`. Su lista de dependencias es `[]`, porque no necesita recrearse nunca: usa la versión actual de la lista que le da `setItems`.

```ts
const toggleChecked = useCallback(function (id: string) {
  setItems(function (currentItems) {
    return currentItems.map(function (item) {
      if (item.id === id) {
        return { ...item, checked: !item.checked }
      }
      return item
    })
  })
}, [])
```

## Custom hook: `useItems`

Un custom hook es un hook creado por nosotros: una función cuyo nombre empieza por `use` y que dentro usa otros hooks de React. Sirve para sacar la lógica de los componentes y reutilizarla.

`useItems` (en `src/hooks/useItems.ts`) junta `useState`, `useEffect` y `useCallback`, y devuelve la lista, el estado de carga y la función para marcar productos:

```ts
const { items, loading, toggleChecked } = useItems()
```

Lo creamos en vez de poner todo en `App` por tres motivos:

- **Separar la lógica de la interfaz:** el hook sabe dónde están los datos y cómo se modifican; los componentes solo los muestran y llaman a sus funciones.
- **Reutilizarlo:** las páginas Inicio y Compra necesitan la misma lista y las mismas funciones.
- **Cambiar el origen de los datos sin tocar los componentes:** ahora usa datos de ejemplo, y cuando conectemos la API solo cambiará el interior del hook.

Es parecido a un servicio en Java: los controladores lo usan sin saber si los datos vienen de una lista en memoria o de una base de datos.