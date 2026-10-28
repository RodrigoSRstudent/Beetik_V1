# Contrato de la API (I1)

Base: `/api`. Formato JSON. Autenticación: cabecera `Authorization: Bearer <token>`.
Éxito con lista o recurso: `{ "data": ... }`. Error: `{ "error": { "message": "...", "details": [...] } }`.

Leyenda: ✅ implementado · ⏳ pendiente (devuelve 501).

## General
| Método | Ruta | Acceso | Estado |
| --- | --- | --- | --- |
| GET | `/health` | Público | ✅ |

## Autenticación (F6.2, F6.3, D1.1)
| Método | Ruta | Cuerpo | Respuesta | Estado |
| --- | --- | --- | --- | --- |
| POST | `/auth/register` | `{ email, password (≥8), name }` | `201 { user, token }` | ✅ |
| POST | `/auth/login` | `{ email, password }` | `{ user, token }` | ✅ |
| GET | `/auth/me` | — | `{ user }` | ✅ |

`user = { id, email, name, role }` con `role` ∈ `CLIENT | DESIGNER | ADMIN`.

## Catálogo (B2)
| Método | Ruta | Parámetros | Estado |
| --- | --- | --- | --- |
| GET | `/categories` | — | ✅ |
| GET | `/products` | `?category=<slug>&search=<texto>` | ✅ |
| GET | `/products/:id` | `id` o `slug` | ✅ |
| GET | `/materials` | — | ✅ |

Producto: `{ id, slug, name, description, images[], basePrice | null, dimensions, category, options[], materials[] }`.
`basePrice: null` = requiere cotización. `options[]` = `{ key, label, type, required, choices?: [{ value, label, priceDelta }] }`.

## Estados y seguimiento (B8)
| Método | Ruta | Acceso | Estado |
| --- | --- | --- | --- |
| GET | `/statuses` | Público | ✅ |
| GET | `/requests/:id/tracking` | Dueño / diseñador | ⏳ B8.15 |
| PATCH | `/requests/:id/status` | Según `status.machine.js` | ⏳ B8.16 |

## Chat de requerimientos (B3) ⏳
`POST /chat/sessions` · `GET /chat/sessions/:id/next` · `POST /chat/sessions/:id/answers` · `GET /chat/sessions/:id/summary` · `POST /chat/sessions/:id/attachments`

## Solicitudes (B4) ⏳
`POST /requests` · `GET /requests` (solo las del cliente) · `GET /requests/:id`

## Diseñador (B5, B6, B7) ⏳
`GET /designer/requests` · `POST /designer/requests/:id/questions` · `POST /designer/requests/:id/approve` · `POST /designer/requests/:id/pause` · `POST /designer/requests/:id/proposals` · `POST /designer/proposals/:id/send` · `PATCH /designer/requests/:id/material` · `POST /designer/requests/:id/production`

> Al implementar un endpoint pendiente: quita el `501`, actualiza esta tabla y avisa al equipo de frontend.
