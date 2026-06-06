# moraTools (mora-inventory)

Herramienta de plantillas para la integración de inventario de restaurant.pe.
Permite gestionar plantillas de inventario, cargar/exportar datos en Excel,
administrar ítems, roles de usuario y precios por canal.

## Stack

- **Framework:** [Quasar](https://quasar.dev) (Vue 3 + Vite) en TypeScript
- **Estado:** Pinia
- **Backend / Auth:** [Supabase](https://supabase.com) (Postgres + Auth)
- **Grids / tablas:** Handsontable y DevExtreme
- **Excel / archivos:** exceljs, xlsx-js-style, read-excel-file, pdfmake
- **Deploy:** Vercel

## Requisitos

- Node.js `^14.19 || ^16 || ^18` (ver `engines` en `package.json`)
- Yarn `>= 1.21.1`

## Configuración

Las credenciales **no** están en el código. Copiá el archivo de ejemplo y completá
con tus valores reales (las encontrás en el panel de Supabase → Settings → API):

```bash
cp .env.example .env
```

```env
# .env  (gitignored — nunca se commitea)
SUPABASE_API_KEY_PUBLIC=tu-anon-key
SUPABASE_AUTHORIZATION_PUBLIC=Bearer tu-anon-key
```

> ⚠️ **Solo la key `anon` (pública) va en el frontend.** Está protegida por las
> políticas de Row Level Security (RLS) de Supabase. La key `service_role`
> (admin) **nunca** debe colocarse en variables del cliente ni en este repo.

En Vercel, configurá esas mismas variables en *Project Settings → Environment Variables*.

## Desarrollo

```bash
yarn                 # instalar dependencias
quasar dev           # servidor de desarrollo con hot-reload (http://localhost:9000)
```

## Scripts

| Comando         | Descripción                                  |
| --------------- | -------------------------------------------- |
| `yarn lint`     | Linter sobre `.js`, `.ts`, `.vue`            |
| `yarn format`   | Formatea con Prettier                        |
| `yarn build`    | Build de producción (`quasar build`)         |
| `yarn deploy`   | Deploy a Vercel                              |

## Estructura

```
src/
├── auth/         # autenticación (componentes, páginas, composables) vía @vueauth/supabase
├── boot/         # inicialización de plugins (i18n, axios, supabase, pdfmake)
├── common/       # utilidades, servicios y modelos compartidos
├── components/   # componentes reutilizables (inventario físico, modales, etc.)
├── layouts/      # layouts (Principal, Authenticated, Main)
├── pages/        # páginas ruteadas (inventario, plantillas, roles, pivot de precios)
├── router/       # definición de rutas
└── stores/       # stores de Pinia
```

## Rutas principales

| Ruta                          | Página                       | Descripción                       |
| ----------------------------- | ---------------------------- | --------------------------------- |
| `/login`                      | Login                        | Autenticación con Supabase        |
| `/dashboard`                  | UserDashboard                | Panel principal                   |
| `/managerinventorytemplate`   | ManagerInventoryTemplate     | Gestión de plantillas             |
| `/handleinventorytemplate`    | HandleInventoryTemplate      | Manejo de una plantilla           |
| `/managerinventory`           | ManagerInventory             | Inventario                        |
| `/userrole`                   | UserRole                     | Roles de usuario                  |
| `/precioxcanal`               | ItemPivot                    | Precios por canal                 |

## Documentación de Quasar

Para configuración avanzada, ver [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).
