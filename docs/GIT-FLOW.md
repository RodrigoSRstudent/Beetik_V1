# Flujo de trabajo en Git (I2, I3)

## Ramas
- `main`: siempre estable; lo que se presenta o se despliega.
- `develop`: integración del trabajo del equipo.
- `feature/<id-tarea>-<descripcion-corta>`: una por tarea. Ejemplos: `feature/F2.6-filtro-categorias`, `feature/B4.6-crear-solicitud`.

## Reglas
1. Crea tu rama desde `develop` y trabaja solo una tarea por rama.
2. Haz commits pequeños con mensajes claros: `F2.6: filtra el catálogo por categoría`.
3. Abre un Pull Request hacia `develop` y pide revisión a al menos un compañero.
4. Antes de abrir el PR: `git pull origin develop` en tu rama, resuelve conflictos y corre `npm test`.
5. No se hace push directo a `main` ni a `develop`.
6. Nunca subas `.env`, contraseñas ni llaves. Si pasó, cambia el secreto de inmediato.

## Reparto sugerido para evitar conflictos
Pongan de acuerdo quién toma cada tarea del backlog antes de empezar. Si dos personas tocan el mismo archivo, coordínense: los puntos de choque habituales son `apps/web/src/app/router.jsx`, `apps/api/src/routes.js` y `apps/api/prisma/schema.prisma`.

## Cambios de base de datos
Edita `schema.prisma`, ejecuta `npm run db:migrate -- --name <descripcion>` y sube **la carpeta de migración generada**. Los demás aplican el cambio con `npm run db:migrate`. Si dos personas crean migraciones a la vez, la segunda debe actualizar su rama y regenerar la suya.

## Configuración recomendada en GitHub (repo privado)
- Settings → Collaborators: invitar a los compañeros.
- Settings → Branches: proteger `main` y `develop` (exigir Pull Request y que pase el CI).
- Primer arranque: tras `npm install`, sube también `package-lock.json` (el CI usa `npm ci`).
