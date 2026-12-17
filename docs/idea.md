# NoteCart – Idea del proyecto

> *Tu lista de la compra, siempre contigo*

## Problema que resuelve

Muchas personas siguen haciendo la lista de la compra en papel y boli. Van apuntando las cosas según se acuerdan, así que la lista queda desordenada. En el supermercado hay que ir y volver por los pasillos, y es fácil olvidar algo o dejarse la lista en casa.

NoteCart permite apuntar en el móvil lo que hace falta comprar y **lo clasifica automáticamente por secciones del supermercado** (fruta, congelados, baño, limpieza, snacks…). Así, al llegar a cada pasillo, la persona ve de un vistazo lo que tiene que coger.

Ya existen apps de lista de la compra, pero suelen tener muchas opciones y requieren crear una cuenta. NoteCart se diferencia por su **sencillez**: está pensada para personas que hoy usan papel y boli.

## Usuario objetivo

Personas de unos **50 años en adelante** que hacen la compra de su casa y no están acostumbradas a apps complejas. Por eso la app tiene:

- Letra y botones grandes.
- Pocas pantallas y una navegación sencilla.
- Ningún registro ni inicio de sesión.

## Funcionalidades principales

- Añadir productos desde la pantalla de inicio, con la pregunta «¿Qué más necesitas comprar?».
- Clasificación automática de cada producto en su sección del supermercado.
- Ver la lista agrupada por secciones.
- Marcar un producto como importante: se destaca con otro color o tamaño y aparece también en un bloque «Importante» arriba del todo.
- Cambiar la sección de un producto mal clasificado.
- Marcar un producto como cogido mientras se compra.
- Borrar un producto.
- Finalizar la compra («Ya he hecho la compra»): la lista se guarda en el historial y empieza una lista nueva.
- Consultar el historial de compras anteriores como orientación.

## Funcionalidades opcionales

- Compartir la lista por WhatsApp, por ejemplo para mandar a un hijo a comprar.
- Cantidad y unidad en cada producto (por ejemplo, «leche 6 botellas» o «naranjas 3 kg»), con la unidad elegida en un desplegable.
- Repetir productos de una compra anterior desde el historial.
- Sugerencias al escribir (al teclear «plá…», sugerir «plátano»).
- Modo de letra extra grande o alto contraste.

## Mejoras futuras

- **Asistente por voz con IA:** decir en voz alta lo que falta y que la app lo añada y lo clasifique sola.
- **Lista familiar compartida:** una persona crea la lista y la app genera un código aleatorio difícil de adivinar (por ejemplo, `K7P2-QX9M`). El resto de la familia introduce ese código y todos ven y editan la misma lista, sin necesidad de cuentas ni contraseñas. Para guardar las listas de forma permanente, esta mejora necesitaría una base de datos.

## Estado final

De las funcionalidades principales, se han hecho todas salvo el bloque «Importante» arriba del todo: los productos importantes se destacan en amarillo dentro de su sección. El botón se llama finalmente «Finalizar compra», y el historial distingue lo que se compró de lo que no.

De las opcionales, se ha hecho **cantidad y unidad**. El resto, junto con las mejoras futuras, queda para más adelante. La base de datos llegará en la siguiente fase del bootcamp.

## Repositorio

https://github.com/isma-PROG8/notecart
