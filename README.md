# Saldo

Una app sencilla y adaptable para registrar, editar, buscar y eliminar gastos, además de crear objetivos con un presupuesto máximo y ver cuánto queda conforme se asignan gastos. Las cuentas, gastos y objetivos se sincronizan entre dispositivos con Supabase; las políticas de seguridad aseguran que cada persona solo acceda a sus propios datos.

La moneda inicial es el colón costarricense (CRC).

## Requisitos

- Node.js 20.19+ o 22.12+
- Un proyecto de Supabase (el plan gratuito es suficiente)

## Configuración local

1. Instala dependencias: `npm install`.
2. Copia `.env.example` como `.env.local`.
3. En Supabase, abre **Project Settings → API** y copia el Project URL y la clave `anon`/publishable en `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-clave-publica
   ```

4. En Supabase, abre **SQL Editor**, pega y ejecuta [`supabase/schema.sql`](./supabase/schema.sql).
5. Inicia la app: `npm run dev`.

Sin las variables de Supabase, la app muestra una guía de configuración; no guarda datos localmente ni finge que están sincronizados.

Para una instalación existente, ejecuta también la migración [`supabase/migrations/20261211000000_goals.sql`](./supabase/migrations/20261211000000_goals.sql) en el SQL Editor para agregar la tabla de objetivos y su relación con los gastos.

## Publicar en Vercel

1. Crea un repositorio **privado** en GitHub. Desde la carpeta del proyecto, publica el código:

   ```bash
   git init
   git add .
   git commit -m "Initial Saldo app"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/finanzas-dereck.git
   git push -u origin main
   ```

2. Impórtalo en Vercel.
3. En **Settings → Environment Variables**, agrega `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los mismos valores de Supabase.
4. Despliega. Vercel detecta Vite automáticamente; el comando de compilación es `npm run build` y la carpeta de salida es `dist`.
5. En **Authentication → URL Configuration**, configura el dominio de Vercel como **Site URL** y como URL permitida de redirección para la confirmación por correo.

La clave `anon` es una clave pública para el cliente; nunca uses la `service_role` en el navegador ni la subas al repositorio. La seguridad de los registros depende de las políticas RLS incluidas en el SQL.

## Verificación

```bash
npm run build
```
