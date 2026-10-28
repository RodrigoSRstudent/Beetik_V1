# Estado del backlog

Qué quedó hecho en la base y qué falta. IDs de [`lista_de_tareas.md`](lista_de_tareas.md).

## Base entregada
| Área | Tareas | Estado |
| --- | --- | --- |
| Arquitectura frontend | F1.1 a F1.8 | ✅ Estructura, rutas, estilos base, navbar, footer (contenido provisional), adaptable, estados de carga y error |
| Catálogo (frontend) | F2.4 a F2.7, F2.9, F2.10 | ✅ Tarjeta, categorías, filtro, búsqueda, conexión con API, vacío/error |
| Catálogo (pendiente) | F2.1 a F2.3, F2.8 | ⏳ Acordar categorías reales, definir campos finales, pulir diseño |
| Detalle de producto | F3.1 a F3.8 | ✅ Versión básica; F3.9/F3.10 enlazan al chat (pendiente) |
| Carrito | F5.1 a F5.9 | ✅ Local y persistente; F5.10 a F5.12 pendientes |
| Cuenta | F6.1 a F6.3 | ✅ Registro e inicio de sesión (decisión F6.1: por ahora requiere cuenta) |
| Arquitectura backend | B1.1 a B1.15 | ✅ Estructura, `.env`, esquema completo, seed (migración: se genera con el primer `db:migrate`) |
| Catálogo (backend) | B2.1 a B2.5, B2.8, B2.9 | ✅ Endpoints y seed; B2.6, B2.7, B2.10 pendientes |
| Estados | B8.1 a B8.14, B8.17 | ✅ Catálogo, transiciones y pruebas; B8.15, B8.16 (endpoints) pendientes |
| Integración | I1 a I4, I19 | ✅ Contrato inicial, repo, flujo de ramas, entorno, README de instalación |

## Pendiente (esqueletos con `TODO` en el código)
- **Chat y cuestionario:** F4.x, B3.x (modelo de datos y preguntas de ejemplo ya listos).
- **Solicitudes:** F5.10 a F5.12, B4.x.
- **Seguimiento del cliente:** F6.4 a F6.12.
- **Diseñador y diseño:** B5.x, B6.x, D1.x.
- **Fabricación:** B7.x.
- **Pruebas e integración final:** I5 a I18, I20.

## Primeros pasos sugeridos para el equipo
1. Validar categorías, campos de producto y estados (F2.1, F2.2, `ESTADOS.md`).
2. Repartir: quien tome **B4** (solicitudes) desbloquea F5.10–F5.12 y casi todo el panel del diseñador.
3. Implementar el chat (B3 + F4) en paralelo; ya existe el modelo `Questionnaire`.
