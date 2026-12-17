# Pruebas de NoteCart

## Cómo se ha probado

Pruebas **manuales** de todas las funcionalidades, siguiendo una lista ordenada por página. Para cada prueba se anota la acción, el resultado esperado y si se cumple.

- **Entorno:** frontend con Vite (`http://localhost:5173`) y backend con Express (`http://localhost:3000`), en Chrome sobre Windows.
- **Datos:** se parte del backend recién arrancado, con la lista y el historial vacíos (los datos se guardan en memoria).
- **Responsive:** la app se ha visto a 375 px (móvil) y a 1366 px (ordenador).
- **Consola:** se ha revisado la consola del navegador durante todas las pruebas.

## Pruebas funcionales

### Inicio

| # | Acción | Resultado esperado | Resultado |
|---|---|---|---|
| 1 | Abrir la app | «Cargando tu lista...» y después «Tu lista está vacía.» | ✅ |
| 2 | Pulsar «Añadir» sin escribir nada | «Escribe qué quieres comprar.» | ✅ |
| 3 | Añadir «Leche» con cantidad 0 | «La cantidad debe ser un número mayor que 0.» | ✅ |
| 4 | Añadir «Leche» con unidad y sin cantidad | «Si eliges una unidad, escribe también la cantidad.» | ✅ |
| 5 | Añadir «Leche», 6, «botellas» | «Añadido: Leche»; aparece en Lácteos y huevos con «· 6 botellas» | ✅ |
| 6 | Añadir «Patatas fritas» | Va a Snacks | ✅ |
| 7 | Añadir «Zumo de naranja» | Va a Bebidas | ✅ |
| 8 | Añadir «Sardinas», 3, «latas» | Va a Latas y conservas | ✅ |
| 9 | Añadir «Calcetines» | Va a Otros | ✅ |
| 10 | Cambiar «Calcetines» a Limpieza y hogar | Cambia de sección; «Otros» desaparece | ✅ |
| 11 | Marcar «Leche» como importante | Tarjeta amarilla y «★ Importante» | ✅ |
| 12 | Borrar un producto y cancelar | No se borra | ✅ |
| 13 | Borrar un producto y aceptar | Desaparece | ✅ |
| 14 | Recargar la página | Todo se mantiene | ✅ |

### Compra

| # | Acción | Resultado esperado | Resultado |
|---|---|---|---|
| 15 | Pulsar «A COMPRAR» | Va a Compra; casillas visibles y sin botones de edición | ✅ |
| 16 | Tachar un producto | Tachado y gris; la barra de progreso avanza | ✅ |
| 17 | Recargar la página | El producto sigue tachado | ✅ |
| 18 | Añadir «Pan» desde Compra | Aparece en Panadería | ✅ |
| 19 | «Finalizar compra» y cancelar | No pasa nada; avisa de los productos sin tachar | ✅ |
| 20 | «Finalizar compra» y aceptar | Lleva al Historial | ✅ |

### Historial

| # | Acción | Resultado esperado | Resultado |
|---|---|---|---|
| 21 | Ver el Historial | La compra con su fecha, el resumen y los bloques Comprado / No comprado | ✅ |
| 22 | Volver a Inicio | «Tu lista está vacía.» | ✅ |
| 23 | Hacer y finalizar una segunda compra | Aparece la primera del historial | ✅ |

### Errores y navegación

| # | Acción | Resultado esperado | Resultado |
|---|---|---|---|
| 24 | Parar el backend y recargar | Mensaje de error y botón «Reintentar» | ✅ |
| 25 | Con el backend parado, añadir un producto | Error bajo el formulario; lo escrito se conserva | ✅ |
| 26 | Arrancar el backend y pulsar «Reintentar» | La lista se carga de nuevo | ✅ |
| 27 | Ir a `/hola` | Página 404 con «Volver al inicio» | ✅ |
| 28 | Usar los tres botones del menú inferior | Cada uno lleva a su página y se marca como activo | ✅ |

## Diseño responsive

| Pantalla | Comprobación | Resultado |
|---|---|---|
| Móvil (375 px) | Los botones de cada tarjeta bajan debajo del nombre | ✅ |
| Móvil (375 px) | Cantidad y unidad, uno debajo del otro y sin cortarse | ✅ (tras corregirlo) |
| Ordenador (1366 px) | El contenido no se estira: columna centrada de 768 px | ✅ (tras corregirlo) |

## Consola

No aparece ningún error ni aviso de la app durante las pruebas. Solo salen los mensajes normales de Vite y la sugerencia de instalar React DevTools. Cuando el backend está apagado, los avisos de conexión