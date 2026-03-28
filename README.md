# Aether Pro Tracker

Aplicación para gestionar múltiples cuentas de League of Legends con timer de decay preciso (Diamond/Master+), historial de partidas, estadísticas DPM, maestría de campeones, leaderboard y partida en vivo.

## Requisitos

- **Node.js** 18+
- **Cuenta Riot** y **API Key** de desarrollo ([Riot Developer Portal](https://developer.riotgames.com/))

## Instalación

```bash
npm install
```

## Variables de entorno

Copia `.env.example` a `.env.local` y opcionalmente define:

- `RIOT_API_KEY`: API Key de Riot. Si no se define, la aplicación usará la clave que el usuario pegue en Configuración (se envía en cada petición al proxy). En producción es recomendable usar solo la variable de entorno para no exponer la clave en el cliente.

```bash
cp .env.example .env.local
```

## Scripts

- `npm run dev` — Inicia el servidor de desarrollo en el puerto 3002
- `npm run build` — Genera la build de producción
- `npm run start` — Inicia el servidor en modo producción
- `npm run lint` — Ejecuta ESLint

## Estructura principal

- `src/app/` — App Router de Next.js (layout raíz, grupo `(app)` con layout con sidebar y rutas)
- `src/app/(app)/dashboard/` — Dashboard con cuentas guardadas, filtro y orden
- `src/app/(app)/dpm|champions|mastery|history|leaderboard|insights|live/` — Vistas por sección
- `src/components/` — Componentes reutilizables (AccountCard, Sidebar, SearchBar, etc.)
- `src/context/AppContext.jsx` — Estado global (usuario, API key, cuentas)
- `src/hooks/useAccountData.js` — Obtención de datos de cuenta (summoner, ligas, decay, apex)
- `src/lib/decayUtils.js` — Utilidades de decay y emblemas de rango
- `src/services/` — riotApi.js (proxy a Riot), kvService.js (persistencia/sync)

## Uso

1. Inicia la app con `npm run dev`.
2. Inicia sesión con un perfil local (la app usa almacenamiento local y opcionalmente Vercel KV para sincronizar cuentas).
3. Configura tu **RIOT API KEY** en el icono de ajustes del sidebar.
4. Añade cuentas con el formato `Nombre#TAG` y selecciona la región.
5. Navega por Dashboard, DPM, Campeones, Maestría, Historial, Ranking, Insights y Live Game.

## Tecnologías

- Next.js 16 (App Router), React 19, Tailwind CSS, Recharts, Axios, Vercel KV (opcional).
