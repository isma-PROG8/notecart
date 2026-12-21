# NoteCart

> *Tu lista de la compra, siempre contigo*

NoteCart es una aplicación web de lista de la compra pensada para personas de 50 años en adelante. Permite apuntar lo que hace falta comprar y **lo clasifica automáticamente por secciones del supermercado**, para encontrar cada producto pasillo a pasillo. En la tienda se van tachando los productos y, al terminar, la compra se guarda en un historial. La lista se puede **compartir con la familia** mediante un código.

Proyecto de la **Fase 5** del Bootcamp DAW de Corner Estudios.

## Enlaces

- **App:** https://notecart-psi.vercel.app
- **API:** https://notecart-psi.vercel.app/api/v1 (por ejemplo, `/api/v1/lists/:code/items`)
- **Tablero Kanban (Trello):** https://trello.com/b/5rlw9Wk7/notecart
- **Repositorio:** https://github.com/isma-PROG8/notecart

## Funcionalidades

- **Inicio:** añadir productos (con cantidad y unidad opcionales), que el servidor clasifica solo en una de 17 secciones; ver la lista ordenada como el supermercado; marcar como importante; cambiar de sección y borrar.
- **Compra:** tachar productos, barra de progreso, añadir algo olvidado y finalizar la compra.
- **Historial:** las compras terminadas, con fecha y hora, separando lo comprado de lo no comprado.
- **Lista familiar:** cada lista tiene un código de 6 caracteres que se ve arriba. Con **Compartir** se copia y, con **Unirme a una lista**, otro familiar entra en la misma lista: los dos ven y añaden los mismos productos. **Crear lista nueva** empieza una lista aparte (por ejemplo, con amigas para la comida de Nochebuena). Al finalizar la compra la lista se vacía, pero el código no cambia.
- **Repetir productos desde el historial:** cada producto de una compra antigua tiene el botón **Añadir a la lista**, para repetirlo sin escribirlo o recuperar lo que se quedó sin comprar. Si ya está en la lista, lo indica en vez de repetirlo.
- **Enviar por WhatsApp:** manda la lista en texto, clasificada por secciones y con las cantidades, para que alguien sin la app pueda hacer la compra.
- Diseño sencillo, con letra y botones grandes, pensado para el móvil y sin registro.

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS, React Router y Vite |
| Backend | Node.js, Express 5, TypeScript y pg |
| Base de datos | PostgreSQL en Neon |
| Despliegue | Vercel (frontend estático y backend como función) |

## Estructura del proyecto

```
notecart/
├── src/          → frontend (React)
│   ├── api/          → capa de red tipada (client.ts)
│   ├── components/   → componentes reutilizables
│   ├── config/       → lista de secciones
│   ├── context/      → estado global (la lista y su código)
│   ├── hooks/        → useItems y usePurchases
│   ├── pages/        → Inicio, Compra, Historial y 404
│   ├── types/        → tipos compartidos con el backend
│   └── utils/        → funciones de ayuda (fechas, texto para WhatsApp)
├── server/       → backend (Express)
│   └── src/
│       ├── routes/       → URL + método → controlador
│       ├── controllers/  → validan y responden
│       ├── services/     → lógica y datos
│       ├── config/       → diccionario de secciones y conexión a la base de datos
│       ├── middlewares/  → errores en JSON y búsqueda de la lista por su código
│       ├── types/
│       └── utils/        → normalizar texto y generar códigos
├── api/          → función de Vercel que publica el backend
└── docs/         → documentación del proyecto
```

## Cómo arrancarlo en local

Hacen falta **dos terminales**: una para el backend y otra para el frontend.

1. Copia `.env.example` como `.env` en la raíz. Para el backend necesitas tu propia base de datos PostgreSQL en Neon: crea las tablas y pon tu URL de conexión en `server/.env` (ver [Crear las tablas](docs/database.md#crear-las-tablas)).
2. **Backend** (primera terminal):
   ```bash
   cd server
   npm install
   npm run dev
   ```
   Queda escuchando en http://localhost:3000.
3. **Frontend** (segunda terminal, desde la raíz):
   ```bash
   npm install
   npm run dev
   ```
4. Abre http://localhost:5173.

Los datos se guardan en una base de datos PostgreSQL en Neon, así que no se pierden al reiniciar el servidor. El código de la lista se guarda en el navegador, así que al volver a abrir la app se carga la misma lista.

## API

| Método | Ruta | Qué hace |
|---|---|---|
| POST | `/api/v1/lists` | Crea una lista nueva y devuelve su código |
| GET | `/api/v1/lists/:code` | Comprueba que existe una lista con ese código |
| GET | `/api/v1/lists/:code/items` | Devuelve los productos de la lista |
| POST | `/api/v1/lists/:code/items` | Crea y clasifica un producto |
| PATCH | `/api/v1/lists/:code/items/:id` | Cambia `checked`, `important` o `section` |
| DELETE | `/api/v1/lists/:code/items/:id` | Borra un producto |
| GET | `/api/v1/lists/:code/purchases` | Devuelve el historial de la lista |
| POST | `/api/v1/lists/:code/purchases` | Finaliza la compra y vacía la lista |

Detalle de cada endpoint en [docs/api.md](docs/api.md).

## Documentación

| Documento | Contenido |
|---|---|
| [idea.md](docs/idea.md) | La idea, el usuario objetivo y las funcionalidades |
| [agile.md](docs/agile.md) | Agile, Scrum y Kanban |
| [project-management.md](docs/project-management.md) | Trello y flujo de trabajo con Git |
| [design.md](docs/design.md) | Arquitectura, estado, API y flujo de datos |
| [components.md](docs/components.md) | Componentes y props |
| [hooks.md](docs/hooks.md) | Hooks de React y hooks propios |
| [context.md](docs/context.md) | Estado global con Context |
| [routing.md](docs/routing.md) | Rutas y navegación |
| [forms.md](docs/forms.md) | Formularios y validación |
| [api.md](docs/api.md) | El backend y su API REST |
| [api-client.md](docs/api-client.md) | La capa de red y el contrato de tipos |
| [database.md](docs/database.md) | Base de datos PostgreSQL con Neon |
| [testing.md](docs/testing.md) | Pruebas y fallos corregidos |
| [deployment.md](docs/deployment.md) | Despliegue en Vercel |
| [retrospective.md](docs/retrospective.md) | Qué he aprendido y reflexión final |

## Autor

Ismael García Navarro — [isma-PROG8](https://github.com/isma-PROG8)