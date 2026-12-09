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

## Ejecutar con Docker

Necesitas Docker Desktop abierto. Desde la carpeta raiz del proyecto, crea el archivo local de configuracion y pon una password para MySQL:

```powershell
Copy-Item docker.env.example docker.env
```

Edita `docker.env` y cambia `MYSQL_ROOT_PASSWORD`. Ese archivo esta ignorado por Git.

Si tienes el backend o frontend corriendo localmente, detenlos primero para liberar los puertos 4000 y 5173. Despues inicia los contenedores:

```powershell
docker compose --env-file docker.env up --build -d
docker compose ps
```

Abre `http://localhost:5173`. La API queda en `http://localhost:4000`. MySQL se publica en el puerto local `3307`, para no chocar con una instalacion local de MySQL que use el puerto 3306.

La primera vez, Docker crea la base `dbcinema` e importa `DbCinema.sql`. Los datos quedan guardados en un volumen de Docker. Para detener la aplicacion sin borrar la base:

```powershell
docker compose down
```

No uses `docker compose down -v` salvo que quieras borrar tambien la base guardada.

## Estado del proyecto

La aplicacion incluye busqueda, filtro por genero y detalles de peliculas. Las tres pruebas automatizadas pasan localmente y GitHub Actions las ejecuta al subir cambios. Docker permite iniciar la base de datos, la API y el frontend en contenedores.
