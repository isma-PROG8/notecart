# Retrospectiva de NoteCart

## Qué he aprendido

- **TypeScript:** tipar los datos con `interface` (`Item`, `Purchase`, las props de cada componente) y usar los tipos como un contrato entre frontend y backend. También los genéricos, como `request<T>`.
- **React:** dividir la interfaz en componentes reutilizables con props; los hooks (`useState`, `useEffect`, `useMemo`, `useCallback`) y crear hooks propios (`useItems`, `usePurchases`); compartir datos entre páginas con Context; las rutas con React Router y los formularios controlados con validación.
- **Tailwind CSS:** dar estilos con clases directamente en los componentes y adaptar el diseño al móvil.
- **Express:** crear una API REST organizada por capas (rutas, controladores y servicios), con validación, códigos de estado y manejo de errores.
- **Conectar las dos partes:** una capa de red tipada con `fetch`, los estados de carga y error, y el proxy de Vite.
- **Despliegue:** publicar frontend y backend en Vercel y usar variables de entorno.
- **Forma de trabajar:** organizar el proyecto en Trello con Kanban, trabajar con ramas de Git (`main` ← `dev` ← una rama por parte) y documentar cada parte con detalle en `docs/`.

## Cómo conecté frontend, backend y API

El frontend y el backend se comunican a través de una API REST, enviándose JSON. El recorrido completo, por ejemplo al añadir un producto, es:

1. El usuario pulsa «Añadir» en un componente (`AddItemForm`).
2. El componente llama a `addItem`, del hook `useItems`, a través del Context.
3. El hook llama a `createItem` de la capa de red (`src/api/client.ts`), que hace la petición HTTP con `fetch`.
4. En el backend, la ruta dirige la petición al controlador, que valida los datos, y este llama al servicio, que tiene la lógica: clasifica el producto y lo guarda.
5. El backend responde con JSON y un código de estado: 201 si ha ido bien, o 400 con un mensaje si los datos estaban mal.
6. La capa de red devuelve los datos, o lanza un error con ese mensaje.
7. El hook actualiza el estado y React repinta la pantalla con el producto nuevo, o muestra el error.

Los tipos de TypeScript (`Item`, `NewItem`…) son iguales en los dos lados, y funcionan como un contrato: si uno espera algo distinto de lo que manda el otro, el editor avisa antes de ejecutar.

## Principales problemas

En algunos momentos me sentí perdido, sobre todo al empezar cosas nuevas. Lo resolví avanzando paso a paso y pidiendo que me explicaran cada línea hasta entenderla.

| Problema | Cómo lo resolví |
|---|---|
| `FormEvent` aparecía tachado (obsoleto) en el formulario | Lo cambié por `SyntheticEvent<HTMLFormElement>` |
| El autocompletado de VS Code dejó de funcionar | Era el límite gratuito de Copilot; seguí con el autocompletado normal del editor |
| El frontend (puerto 5173) no podía llamar al backend (puerto 3000) por CORS | Un proxy en `vite.config.ts` que reenvía `/api` al backend |
| Error de tipos con `req.params.id` en Express 5 | Indicar el tipo de los parámetros: `Request<{ id: string }>` |
| El mensaje de error no salía en pantalla | El archivo `ItemList.tsx` no estaba guardado; aprendí a revisar los cambios sin guardar |
| Diseño responsive: en el ordenador todo se estiraba y en el móvil se cortaban textos | Limitar el ancho (`max-w-3xl mx-auto`) y que los campos bajen de línea en pantallas estrechas (`flex-col`, `flex-wrap`) |
| En las pruebas: secciones desordenadas, plurales mal y otros detalles | Los anoté y corregí los seis en `docs/testing.md` |
| Al desplegar, Vercel no encontraba los archivos del backend (`ERR_MODULE_NOT_FOUND`) | Añadir `.js` a todos los `import` del backend, porque Node lo exige |
| Vercel devolvía la página de React en las rutas de la API | Una regla en `vercel.json` para que `/api/` vaya a la función del backend |

El problema que queda abierto es que los datos se guardan en memoria: se pierden al reiniciar el servidor, y en Vercel puede pasar en cualquier momento. Se resolverá con una base de datos en la siguiente fase.

## Cómo he usado la IA

He usado la IA como acompañante durante todo el proyecto, siguiendo las partes del enunciado del bootcamp. Con ella he construido NoteCart desde cero, paso a paso: la arquitectura, las carpetas, el frontend, el backend y el despliegue.

- **Cómo trabajábamos:** un solo paso cada vez. Para cada paso me daba el código y me lo explicaba **línea a línea**, aunque ya me lo hubiera explicado antes. Yo lo escribía o lo copiaba en mi proyecto, lo probaba y le pasaba el resultado o el error.
- **En qué me ayudó:** la sintaxis, lo que me faltaba en cada archivo, resolver los errores, elegir nombres en inglés para el código y redactar la documentación a partir de mis respuestas (me hacía preguntas de una en una y corregía lo que yo contestaba).
- **Cambios que hizo directamente:** algunos cambios mecánicos los hizo la IA en mis archivos, como añadir `.js` a los `import` del backend o actualizar los documentos de `docs/`. También hizo pruebas de la app en el navegador.
- **Ventaja:** me ha permitido construir una aplicación completa, con frontend, backend y despliegue, que sin ayuda me habría resultado muy difícil a mi nivel.
- **Riesgo:** como la IA lo hace más rápido y mejor que yo, es fácil avanzar en «piloto automático»: que la app funcione sin entender del todo por qué. Para evitarlo, le pedía siempre que me explicara cada línea, me paraba a leerlo antes de seguir y, al final, pedí un documento que explica cada archivo para repasarlo todo.

## Reflexión final

Termino el proyecto sintiéndome productivo. Aunque NoteCart no sea una aplicación que vaya a usar mucha gente, he construido algo completo de principio a fin: frontend, backend, API, pruebas y despliegue. Y, sobre todo, entiendo gran parte de cómo funciona y sé explicar qué hace cada pieza.

No cambiaría la forma de trabajar: seguir las partes del enunciado en orden, probar cada cosa al terminarla y hacer un commit cada vez que algo funcionaba me ha dado un flujo ordenado. Además, ha dejado sitio para mejorar la idea sobre la marcha, con cosas que fueron surgiendo, como marcar productos como importantes, la regla de las latas o separar lo comprado de lo no comprado en el historial.

**Mejoras futuras:**

- **Base de datos** (PostgreSQL con Neon), para que la lista y el historial no se pierdan. Es la siguiente fase del bootcamp.
- **App para el móvil:** primero como PWA, que permite instalarla desde el navegador sin pasar por las tiendas; más adelante, publicarla en Google Play y en la App Store, que tienen coste.
- Las ideas que quedaron pendientes en `idea.md`: la lista familiar compartida con un código, el asistente por voz y compartir la lista por WhatsApp.