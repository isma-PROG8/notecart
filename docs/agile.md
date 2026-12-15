# Metodologías de desarrollo: Agile, Scrum y Kanban

## ¿Qué es Agile?

Agile es una forma de trabajar en el desarrollo de software. Más que una metodología concreta, es una filosofía recogida en el **Manifiesto Ágil** (2001). Consiste en dividir el proyecto en partes pequeñas que se desarrollan en ciclos cortos.

**Objetivo:** entregar software que funcione **pronto y con frecuencia**, recibir la opinión del cliente en cada entrega y **adaptarse a los cambios**, en lugar de seguir un plan cerrado.

Es lo contrario del modelo clásico en cascada, en el que todo se planifica al principio y se entrega al final. Agile se puede aplicar tanto en equipo como trabajando solo, y metodologías como **Scrum** y **Kanban** son formas concretas de aplicarlo.

## Scrum

Scrum es una metodología Agile que organiza el trabajo en periodos cortos llamados **Sprints**. Cada Sprint dura normalmente de 1 a 4 semanas y al final debe haber una parte del producto que funcione. Así el proyecto se desarrolla poco a poco y el proceso se mejora continuamente.

### Roles

- **Product Owner:** representa al cliente, gestiona el backlog y decide qué es prioritario desarrollar.
- **Scrum Master:** facilita el trabajo del equipo y ayuda a eliminar obstáculos.
- **Developers:** desarrollan y construyen el producto.

### Backlog

- **Product Backlog:** lista de todas las funcionalidades y tareas pendientes del proyecto, ordenadas por prioridad. Es una lista viva: el Product Owner la cambia y reordena durante todo el proyecto.
- **Sprint Backlog:** selección de tareas del Product Backlog que los Developers se comprometen a hacer durante un Sprint.

La diferencia es que el Product Backlog contiene todo el trabajo del proyecto y el Sprint Backlog solo el trabajo del Sprint actual.

### Reuniones (eventos)

1. **Sprint Planning:** al empezar el Sprint, se planifica qué tareas se van a realizar.
2. **Daily Scrum:** reunión diaria y corta (unos 15 minutos) para comentar avances, el trabajo del día y posibles problemas.
3. **Sprint Review:** al terminar el Sprint, se enseña el trabajo realizado al Product Owner y al cliente, y se recibe su opinión para ajustar el Product Backlog.
4. **Sprint Retrospective:** se analiza cómo ha trabajado el equipo y qué se puede mejorar en el siguiente Sprint.

## Kanban

Kanban es un método visual para organizar y controlar el trabajo mediante un **tablero** dividido en columnas que representan el estado de cada tarea, por ejemplo:

| Backlog | Todo | In Progress | Review | Done |
|---------|------|-------------|--------|------|

Las **tarjetas** representan tareas y se mueven de columna según su progreso, desde que están pendientes hasta que se terminan.

Además:

- Se suele limitar el número de tareas en curso (**límite WIP**, *Work In Progress*), por ejemplo un máximo de 3 en «In Progress». Así se terminan tareas antes de empezar otras nuevas.
- El trabajo fluye de forma **continua**, sin Sprints.

## Diferencias entre Scrum y Kanban

| Aspecto | Scrum | Kanban |
|---------|-------|--------|
| Tiempo | Periodos fijos llamados Sprints | Flujo continuo, sin periodos obligatorios |
| Roles | Tres roles definidos | No exige roles específicos |
| Reuniones | Reuniones establecidas | No obliga a tener reuniones fijas |
| Prioridades | Normalmente se mantienen durante el Sprint | Se pueden cambiar en cualquier momento |
| Entregas | Al final de cada Sprint | Cada tarea en cuanto se termina |

## ¿Cuándo usar cada una?

- **Scrum:** para desarrollar un producto nuevo con un equipo y un cliente que quiere revisar los avances cada pocas semanas.
- **Kanban:** para equipos de soporte o mantenimiento que reciben tareas e incidencias de forma continua, sin saber cuándo llegarán.

## Metodología elegida para NoteCart

Para NoteCart utilizaré **Kanban**, porque trabajo solo y puedo organizar mis tareas en un tablero de **Trello**, moverlas entre columnas según su progreso y trabajar a mi propio ritmo, sin necesidad de Sprints ni reuniones.
