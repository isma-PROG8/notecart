# Context y estado global

## Cuándo es útil Context API

Context es útil cuando varios componentes o pantallas necesitan los mismos datos. En vez de pasarlos de padre a hijo a través de componentes que no los usan (*prop drilling*), Context los guarda en un solo sitio y cualquier componente los lee directamente. Así, todas las pantallas muestran siempre lo mismo: un cambio en una se ve en las demás.

No conviene usarlo para datos que solo necesita un componente, como el texto del campo «¿Qué quieres comprar?», que solo usa `AddItemForm`. Para eso basta con `useState` dentro del propio componente. Tampoco para el historial, que solo usa la página Historial (con su propio hook, `usePurchases`).

## El problema en NoteCart

Antes de usar Context, la función para marcar un producto como cogido (`toggleChecked`) tenía que pasar por varios componentes que no la usaban:

```
useItems → App → SectionGroup → ItemCard
```

Además, las páginas Inicio y Compra necesitan la misma lista. Si cada una llamara a `useItems` por su cuenta, cada una tendría su propia copia, y un producto añadido en Compra no aparecería en Inicio.

## Implementación

El contexto está en `src/context/ItemsContext.tsx` y tiene tres partes.

### 1. Crear el contexto (`createContext`)

```tsx
const ItemsContext = createContext<ItemsContextValue | null>(null)
```

Crea el sitio compartido. Empieza en `null` porque al principio no tiene datos. `ItemsContextValue` describe todo lo que se comparte:

| Campo | Qué es |
|---|---|
| `items`, `loading`, `error` | La lista y sus estados de red |
| `retry` | Volver a pedir la lista |
| `toggleChecked`, `toggleImportant`, `changeSection` | Modificar un producto |
| `addItem`, `removeItem` | Crear y borrar productos |
| `finishShopping` | Finalizar la compra |

Las acciones son asíncronas (esperan al servidor), por eso su tipo devuelve `Promise<void>`. Cada vez que se añade algo a `useItems`, hay que añadirlo también aquí; si no, ningún componente podría usarlo.

### 2. El Provider (`ItemsProvider`)

```tsx
export function ItemsProvider({ children }: ItemsProviderProps) {
  const value = useItems()

  return (
    <ItemsContext.Provider value={value}>
      {children}
    </ItemsContext.Provider>
  )
}
```

Llama una sola vez al custom hook `useItems` y comparte lo que devuelve con todos los componentes que envuelve (`children`). En `src/main.tsx` envuelve a toda la aplicación:

```tsx
<ItemsProvider>
  <App />
</ItemsProvider>
```

### 3. Consumir el contexto (`useItemsContext`)

```tsx
export function useItemsContext() {
  const context = useContext(ItemsContext)

  if (context === null) {
    throw new Error("useItemsContext debe usarse dentro de ItemsProvider")
  }

  return context
}
```

Es un hook de ayuda para leer el contexto. Si se usa en un componente que no está dentro del Provider, lanza un error claro.

## Dónde se consume

| Componente | Qué lee del contexto |
|---|---|
| `ItemList` | `items`, `loading`, `error` y `retry`, para mostrar la lista, la carga o el error |
| `ItemCard` | `toggleChecked`, `toggleImportant`, `changeSection` y `removeItem` |
| `AddItemForm` | `addItem` |
| `ShoppingPage` | `items` (para el progreso) y `finishShopping` |

Cada componente coge directamente lo que necesita, y `SectionGroup` ya no tiene que pasar funciones a cada `ItemCard`:

```
              ┌── ItemList (lista, carga y error)
              ├── ItemCard (tachar, importante, sección, borrar)
Context ──────┤
(una lista)   ├── AddItemForm (añadir)
              └── ShoppingPage (progreso y finalizar)
```

Como todas las pantallas leen la misma lista, un producto añadido o tachado en una se ve en las demás.
