# Formularios

## Formularios controlados

Un formulario controlado es aquel en el que React guarda el valor de cada campo en su estado (con `useState`), en lugar de dejarlo solo dentro de la casilla. Cada campo muestra lo que hay en el estado (`value`) y, cada vez que el usuario escribe, el evento `onChange` actualiza ese estado. Así, React siempre sabe qué hay escrito en cada campo, lo que permite validarlo antes de enviarlo, mostrar mensajes de error y vaciar los campos después de añadir un producto.

```
el usuario escribe → onChange → setName guarda el texto → React repinta → el campo muestra value={name}
```

## Ejemplo: `AddItemForm`

Es la tarjeta «¿Qué quieres comprar?», que está en las páginas Inicio y Compra (en Compra, para añadir algo olvidado durante la compra). Está en `src/components/AddItemForm.tsx`.

### Campos

| Campo | Tipo | Obligatorio | Estado |
|---|---|---|---|
| Nombre del producto | Texto | Sí | `name` |
| Cantidad | Número (admite decimales, por ejemplo 1,5 kg) | No | `quantity` |
| Unidad | Desplegable (unidades, kg, g, litros, botellas, paquetes, cajas, latas, bolsas) | No | `unit` |

La cantidad y la unidad llevan el texto «(opcional)», para que el usuario sepa que puede añadir solo el nombre (por ejemplo, «leche») o con cantidad («leche, 6 botellas»).

### Cada campo con su estado

```tsx
const [name, setName] = useState("")

<input
  id="item-name"
  type="text"
  value={name}
  onChange={function (event) { setName(event.target.value) }}
/>
```

El campo de cantidad es de tipo `number`, así que en el móvil se abre el teclado numérico. La pregunta «¿Qué quieres comprar?» es un `label` conectado al campo del nombre con `htmlFor`: al pulsarla, el cursor va al campo.

### Validaciones

Al pulsar **Añadir** (o Enter), la función `handleSubmit` comprueba los datos antes de añadir el producto. Si algo no es válido, muestra un mensaje en rojo y no añade nada:

| Validación | Mensaje de error |
|---|---|
| El nombre no puede estar vacío (tampoco solo espacios) | «Escribe qué quieres comprar.» |
| Si hay cantidad, debe ser un número mayor que 0 | «La cantidad debe ser un número mayor que 0.» |
| Si se elige una unidad, hace falta la cantidad | «Si eliges una unidad, escribe también la cantidad.» |

```tsx
function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
  event.preventDefault()

  const trimmedName = name.trim()
  if (trimmedName === "") {
    setError("Escribe qué quieres comprar.")
    return
  }
  // ... resto de validaciones
}
```

`event.preventDefault()` evita que el navegador recargue la página al enviar el formulario, que es lo que haría por defecto en HTML.

### Mensaje de confirmación

Si los datos son válidos, se añade el producto a la lista (con la función `addItem` del contexto), se muestra en verde «Añadido: leche» y se vacían los campos para el siguiente producto.

```tsx
addItem(trimmedName, parsedQuantity, unit === "" ? undefined : unit)
setError("")
setSuccess("Añadido: " + trimmedName)
setName("")
setQuantity("")
setUnit("")
```

### Sección del producto

Por ahora, los productos nuevos se añaden a la sección «Otros». Cuando el formulario se conecte a la API, la sección la asignará automáticamente el backend.