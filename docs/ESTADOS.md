# Estados de una solicitud

Fuente de verdad en código: `apps/api/src/modules/tracking/status.machine.js` (el endpoint `GET /api/statuses` los expone al frontend). Si cambias este flujo, actualiza el código, las pruebas (`apps/api/tests`) y este documento.

| Clave | Etiqueta | Siguiente(s) |
| --- | --- | --- |
| `RECEIVED` | Solicitud recibida | `IN_REVIEW` |
| `IN_REVIEW` | En revisión | `INFO_REQUIRED`, `REQUIREMENTS_APPROVED`, `PAUSED`, `REJECTED` |
| `INFO_REQUIRED` | Información requerida | `IN_REVIEW` |
| `REQUIREMENTS_APPROVED` | Requerimientos aprobados | `DESIGN_IN_PROGRESS` |
| `DESIGN_IN_PROGRESS` | Diseño en proceso | `AWAITING_CLIENT_APPROVAL`, `PAUSED` |
| `AWAITING_CLIENT_APPROVAL` | Esperando aprobación del cliente | `DESIGN_APPROVED`, `CHANGES_REQUESTED` |
| `CHANGES_REQUESTED` | Cambios solicitados | `DESIGN_IN_PROGRESS` |
| `DESIGN_APPROVED` | Diseño aprobado | `IN_PRODUCTION` |
| `IN_PRODUCTION` | En fabricación | `QUALITY_CONTROL` |
| `QUALITY_CONTROL` | Control de calidad | `READY_FOR_DELIVERY`, `IN_PRODUCTION` (reimpresión) |
| `READY_FOR_DELIVERY` | Listo para entrega | `DELIVERED` |
| `DELIVERED` | Entregado | — |
| `PAUSED` | Pausada | `IN_REVIEW`, `DESIGN_IN_PROGRESS` |
| `REJECTED` | Rechazada | — |

Reglas de permisos:

- Solo el **cliente** pasa de `AWAITING_CLIENT_APPROVAL` a `DESIGN_APPROVED` o `CHANGES_REQUESTED`.
- El resto de transiciones las ejecuta el **diseñador** o un **admin**.
- No se puede entrar a `IN_PRODUCTION` sin una versión de diseño aprobada (B6.10).
- Cada cambio guarda una fila en `RequestStatusHistory` con estado anterior, nuevo, responsable y fecha (B8.14).

> Los estados `DELIVERED`, `PAUSED` y `REJECTED` se añadieron respecto a la lista B8.2 a B8.12 porque el flujo (entrega, B5.11) los requiere. Valídenlo en equipo.
