# Cine

Aplicación web de gestión y consulta de información de un cine. El proyecto contiene una interfaz en React, una API en Express y un esquema MySQL. La cartelera permite buscar películas por título, filtrarlas por género y consultar sus detalles.

## Requisitos

- Node.js y npm
- MySQL Server 8.0
- MySQL Workbench (recomendado para importar la base de datos)

## Preparar la base de datos

1. Inicia MySQL Server y conéctate desde Workbench con el usuario `root`.
2. Crea el esquema vacío:

   ```sql
   CREATE DATABASE IF NOT EXISTS dbcinema;
   ```

3. Selecciona `dbcinema` en Workbench y ejecuta el archivo `DbCinema.sql` de este repositorio.

El archivo SQL crea tablas y agrega datos de ejemplo. Está pensado para una base vacía; contiene instrucciones que eliminan y vuelven a crear tablas.

## Iniciar el backend

Desde `cinema-backend`, instala dependencias y crea tu archivo local de configuración:

```powershell
cd cinema-backend
npm install
Copy-Item .env.example .env
```

Edita `cinema-backend/.env` y reemplaza `DB_PASSWORD` con la contraseña local de MySQL. No compartas ni subas ese archivo.

Inicia la API:

```powershell
npm run dev
```

La API usa `http://localhost:4000`.

## Iniciar el frontend

En otra terminal, desde `frontend/cliente`:

```powershell
cd frontend/cliente
npm install
npm run dev
```

Abre la dirección local que Vite muestre en la terminal, normalmente `http://localhost:5173`.

## Ejecutar las pruebas

Desde la carpeta `frontend/cliente`, ejecuta:

```powershell
npm test
```

Las pruebas comprueban la búsqueda por título, el caso sin coincidencias y el filtro por género.

## Estado del proyecto

La versión actual contiene las pantallas y funciones existentes del sistema de cine, además de búsqueda, filtro por género y detalles de películas en la cartelera. Las pruebas automatizadas están configuradas; el flujo de GitHub Actions y Docker serán los siguientes avances del proyecto integrador.
