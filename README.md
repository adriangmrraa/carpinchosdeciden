# CARPINCHOS DECIDEN

MVP para participación ciudadana, permitiendo a usuarios ver proyectos, votar y crear nuevos.

## Stack

- **Backend:** Node.js + Express + lowdb (persistencia JSON)
- **Frontend:** React + Vite + React Router + TailwindCSS + framer-motion
- **Auth:** Mock con token simple

## Instalación

1. Instalar dependencias del proyecto: `npm install`

## Ejecución

1. Seed la base de datos: `npm run seed`
2. Ejecutar en desarrollo: `npm run dev`

Esto iniciará el servidor en http://localhost:3000 y el cliente en http://localhost:5173

## Uso

- Ir a http://localhost:5173/login
- Ingresar cualquier usuario (ej. "analia")
- Explorar el feed, votar en proyectos, crear nuevos, ver perfil

## Scripts

- `npm run dev:server` - Inicia el servidor
- `npm run dev:client` - Inicia el cliente
- `npm run dev` - Inicia ambos concurrentemente
- `npm run seed` - Seeds la base de datos
- `npm run reset:db` - Resetea y reseeds la base de datos

## Estructura

- `server/` - Backend con API REST
- `client/` - Frontend React
- `docs/screens` - Capturas de pantalla (placeholder)

## Características

- Feed paginado con búsqueda y ordenamiento
- Votación optimista con animaciones
- Creación de proyectos
- Perfil de usuario
- Diseño responsive y accesible