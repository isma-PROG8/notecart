# Gestión del proyecto

En este documento explico cómo organizo el trabajo de NoteCart.

## Metodología

Uso **Kanban**, porque trabajo solo y me permite organizar las tareas de forma visual y continua, sin Sprints ni reuniones fijas (ver [agile.md](agile.md)).

## Tablero de Trello

Tablero público: https://trello.com/b/5rlw9Wk7/notecart

Tiene cinco columnas:

- **Backlog:** todas las tareas pendientes del proyecto, incluidas las funcionalidades opcionales.
- **Todo:** las próximas tareas que voy a hacer.
- **In Progress:** la tarea en la que estoy trabajando.
- **Review:** tareas terminadas que falta probar o revisar.
- **Done:** tareas terminadas y revisadas.

Cada funcionalidad es una tarjeta con una checklist de **subtareas técnicas**, que voy marcando según avanzo. Trello muestra el progreso de cada tarjeta (por ejemplo, 3/7).

Cojo las tareas siguiendo el orden de las partes del enunciado del bootcamp. El tablero lo actualizo **al final de cada día de trabajo**, moviendo las tarjetas según lo que he hecho.

## Flujo de trabajo con Git

Uso este flujo de ramas:

```
main (estable) ← dev (integración) ← ramas de trabajo
```

- Cada parte del bootcamp se desarrolla en su propia rama, creada a partir de `dev` después de hacer `git pull` (por ejemplo, `docs-agile` o `setup`).
- Hago un commit cada vez que algo funciona, con mensajes en inglés y un prefijo según el tipo de cambio (`docs:`, `chore:`, `feat:`…).
- Al terminar cada parte, subo la rama de trabajo a GitHub, hago el merge en `dev` y subo `dev`.
- Las ramas no se borran, para que quede visible en GitHub el trabajo de cada parte.
- Cuando `dev` está probada y funciona, la llevo a `main` con un **Pull Request** en GitHub. Lo hice en cada entrega importante (la entrega de progreso, el despliegue con backend y el cierre del proyecto). Vercel publica automáticamente cada cambio en `main`.

## Documentación

Toda la documentación del proyecto está en la carpeta `docs/`, un documento por cada parte del bootcamp.