# Arquitectura

## Vista general

```
 Navegador (React)  ──HTTP/JSON──▶  API (Express)  ──Prisma──▶  PostgreSQL
  cliente + panel                    /api/*                      (Docker, gratis)
  del diseñador                          │
                                         └──▶ Archivos subidos (carpeta local `uploads/`)
```

Es un **monolito modular** en un solo repositorio (monorepo con npm workspaces). Para un equipo pequeño es lo más simple de levantar, depurar y desplegar, y los módulos quedan separados por área para poder crecer.

## Decisiones principales

| Decisión | Elección | Motivo |
| --- | --- | --- |
| Un solo frontend para cliente y diseñador | Rutas `/disenador/*` protegidas por rol | Reutiliza componentes, sesión y estilos. Se puede separar después si hace falta. |
| Base de datos | PostgreSQL + Prisma | Gratuito, relacional (los pedidos, versiones y estados son muy relacionales) y el esquema queda versionado en migraciones (B1.14). |
| Preguntas del chat | Guardadas como datos (`Questionnaire` / `Question`) | Se editan sin programar y soportan preguntas condicionales con `showIf` (B3.3, B3.9). |
| Estados del pedido | Una sola máquina de estados en `modules/tracking/status.machine.js` | Cliente, diseñador y backend usan los mismos estados y transiciones (B6.1, B8.13). |
| Precios | Se recalculan en el servidor | El total no depende del navegador (B4.4). `basePrice = null` significa "por cotizar" (B4.5). |
| Archivos | Disco local detrás de `STORAGE_DRIVER` | Gratis hoy; se cambia a un servicio externo sin tocar el resto del código (B2.7). |
| Autenticación | JWT en cabecera `Authorization: Bearer` | Sin dependencias extra. Roles: `CLIENT`, `DESIGNER`, `ADMIN`. |

## Capas del backend (`apps/api/src`)

```
routes.js            Une todos los módulos bajo /api
modules/<área>/
  *.routes.js        Define endpoints y aplica validación y permisos
  *.service.js       Lógica de negocio y acceso a la BD (lo que probarás)
  *.schemas.js       Validación de entrada con Zod
middleware/          auth (JWT y roles), validate, manejo de errores
config/env.js        Lee y valida variables de entorno (B1.3)
```

Regla: las rutas no hablan con la base de datos directamente; lo hacen a través del servicio. Los errores se lanzan con `HttpError` y siempre responden `{ "error": { "message", "details?" } }`.

## Capas del frontend (`apps/web/src`)

```
app/            App, proveedores y mapa de rutas (router.jsx)
pages/          Una pantalla por ruta
features/       Lógica y componentes por área (catalog, cart, account, chat, designer, product)
components/     Piezas compartidas: layout (Navbar, Footer) y ui (Button, Spinner, ErrorMessage…)
api/            Funciones que llaman al backend; únicas que usan fetch
styles/         tokens.css (colores, tipografía, espacios) y global.css
```

Regla: las pantallas no usan `fetch` directamente; llaman funciones de `api/`. Los estados de carga/error/vacío se resuelven con `useAsync` y los componentes `Spinner`, `ErrorMessage` y `EmptyState` (F1.8).

## Crecer a infraestructura de pago

Nada de lo actual lo impide. Camino sugerido cuando llegue el momento:

| Necesidad | Hoy (gratis) | Después |
| --- | --- | --- |
| Base de datos | PostgreSQL en Docker | PostgreSQL administrado (Neon, Supabase, RDS…). Solo cambia `DATABASE_URL`. |
| Archivos | Carpeta `uploads/` | Almacenamiento de objetos (S3 o similar): implementar otro driver de `STORAGE_DRIVER`. |
| Frontend | `vite dev` | Hosting estático / CDN. `npm run build` genera `apps/web/dist`. |
| Backend | `npm run dev` | Contenedor o servicio de aplicaciones. Añadir `Dockerfile` y `npm run db:deploy` al arranque. |
| Avisos al cliente (F6.12) | Se muestran en la app | Correo transaccional o notificaciones push. |
| Pagos | No incluido | Pasarela de pago; el pedido ya distingue precio confirmado de cotización pendiente. |

## Seguridad básica ya incluida

Contraseñas con bcrypt, JWT con expiración, `helmet`, CORS restringido, validación de entradas con Zod, y secretos fuera del código (`.env` ignorado por Git). Pendiente al implementar solicitudes: comprobar siempre que el recurso pertenezca al usuario o al diseñador asignado (B4.11, B4.12, I14).
