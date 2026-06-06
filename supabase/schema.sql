-- =============================================================================
-- moraTools — Esquema reconstruido de Supabase
-- =============================================================================
-- El proyecto Supabase original (xyclixgnixwkizbakynf) se perdió. Este esquema
-- fue REVERSE-ENGINEERED a partir de las queries del código (supabase.from/
-- insert/update/eq y los embeds de PostgREST). NO proviene de un dump real, así
-- que los TIPOS y CONSTRAINTS son la mejor inferencia posible: revisalos.
--
-- IMPORTANTE sobre mayúsculas: PostgREST distingue may/min. Las tablas y columnas
-- con mayúsculas van entre comillas dobles para preservar el case exacto que usa
-- el código (ej: "bizInventoryTemplate", "PLI_Id"). No las saques.
--
-- El catálogo de ítems/stock NO está acá: viene de la API externa de
-- restaurant.pe (getStockParaCuadre). Supabase solo guarda plantillas,
-- inventarios físicos y roles, que referencian ítems externos por su id entero.
--
-- Uso: pegá todo esto en el SQL Editor de tu nuevo proyecto Supabase y ejecutá.
-- =============================================================================

-- ----------------------------------------------------------------------------
-- Roles
-- ----------------------------------------------------------------------------
create table if not exists bizrole (
  id   uuid primary key default gen_random_uuid(),
  role text not null
);

create table if not exists bizrolebyuser (
  id     uuid primary key default gen_random_uuid(),
  roleid uuid references bizrole (id),   -- FK necesaria para el embed *,bizrole(*)
  userid uuid,                           -- auth.users.id (sesión de Supabase)
  email  text
);

-- ----------------------------------------------------------------------------
-- Plantillas de inventario  (prefijos PLI = template, PLZ = zona, pls = subzona)
-- ----------------------------------------------------------------------------
create table if not exists "bizInventoryTemplate" (
  "Id"          uuid primary key,        -- el id lo genera el cliente (uid())
  "Description" text,
  "Comment"     text default '',
  "ReadOnly"    boolean default false,
  "System"      boolean default false
);

create table if not exists "bizTemplateZone" (
  id            bigint generated always as identity primary key,
  "PLI_Id"      uuid references "bizInventoryTemplate" ("Id") on delete cascade,
  "PLZ_Id"      text,                    -- id de zona (uuid generado en el árbol)
  "Description" text
);

create table if not exists biztemplatesubzone (
  id          bigint generated always as identity primary key,
  plz_pli_id  uuid references "bizInventoryTemplate" ("Id") on delete cascade,
  plz_id      text,                      -- id de zona
  pls_id      text,                      -- id de subzona
  description text
);

create table if not exists biztemplateitem (
  id            bigint generated always as identity primary key,
  pls_plz_pli_id uuid references "bizInventoryTemplate" ("Id") on delete cascade,
  pls_plz_id    text,                    -- id de zona
  pls_id        text,                    -- id de subzona
  item          integer                  -- item_id del catálogo externo
);

-- ----------------------------------------------------------------------------
-- Inventario físico  (prefijos pi = inventario, piz = zona, pis = subzona)
-- ----------------------------------------------------------------------------
create table if not exists bizphysicalinventory (
  id          uuid primary key,          -- id generado por el cliente
  description text,
  store       text,
  store_id    text,
  comment     text default '',
  created_at  timestamptz,
  update_at   timestamptz,
  created_by  text,                      -- email del usuario
  "create"    date,                      -- "create" va comillado: palabra reservada
  status      text
);

create table if not exists bizphysicalinventoryzone (
  id          bigint generated always as identity primary key,
  pi_id       uuid references bizphysicalinventory (id) on delete cascade,
  piz_id      text,
  description text
);

create table if not exists bizphysicalinventorysubzone (
  id           bigint generated always as identity primary key,
  pis_piz_pi_id uuid references bizphysicalinventory (id) on delete cascade,
  pis_piz_id   text,
  pis_id       text,
  description  text
);

create table if not exists bizphysicalinventoryitems (
  id           bigint generated always as identity primary key,
  pis_piz_pi_id uuid references bizphysicalinventory (id) on delete cascade,
  pis_piz_id   text,
  pis_id       text,
  item         integer,                  -- item_id del catálogo externo
  qty          numeric                   -- cantidad contada (.update({ qty }))
);

-- ----------------------------------------------------------------------------
-- bizItem (opcional / incierto)
-- ----------------------------------------------------------------------------
-- El código hace Verify.findItem() contra rest/v1/bizItem, pero las columnas no
-- se pueden inferir con certeza desde el código (la data real de ítems viene de
-- la API externa). Descomentá y ajustá si confirmás que esta tabla se usa.
-- create table if not exists "bizItem" (
--   id   uuid primary key default gen_random_uuid(),
--   item_id integer,
--   item_descripcion text
-- );

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
-- ⚠️ ADVERTENCIA: con el login de la app desactivado, las queries usan la key
-- anon SIN usuario. Las políticas de abajo dan acceso TOTAL a anon (cualquiera
-- con el link lee/escribe). Esto es INSEGURO para producción. Si volvés a activar
-- el login, reemplazá estas políticas por unas basadas en auth.uid()/rol.
-- ----------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array[
    'bizrole','bizrolebyuser','bizInventoryTemplate','bizTemplateZone',
    'biztemplatesubzone','biztemplateitem','bizphysicalinventory',
    'bizphysicalinventoryzone','bizphysicalinventorysubzone','bizphysicalinventoryitems'
  ]
  loop
    execute format('alter table %I enable row level security;', t);
    execute format('drop policy if exists "acceso_anon_total" on %I;', t);
    execute format($p$
      create policy "acceso_anon_total" on %I
      for all to anon, authenticated using (true) with check (true);
    $p$, t);
  end loop;
end $$;
