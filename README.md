# CineTec - Proyecto integrador

Aplicación web para consultar y administrar información de un cine. Incluye una interfaz en React, una API en Express y una base de datos MySQL. En la cartelera se pueden buscar películas por título, filtrarlas por género y consultar sus detalles. También cuenta con pantallas administrativas para catálogos del cine y una interfaz de selección de asientos.

## Tecnologías y requisitos

- Node.js 22 y npm.
- MySQL Server 8.0 para ejecutar la aplicación localmente.
- Docker Desktop para ejecutarla en contenedores.
- MySQL Workbench es opcional y sirve para importar o revisar la base de datos.

## Preparar la base de datos para ejecución local

1. Inicia MySQL Server y conéctate desde MySQL Workbench con tu usuario local.
2. Crea la base vacía:

   ```sql
   CREATE DATABASE IF NOT EXISTS dbcinema;
   ```

3. Selecciona `dbcinema` y ejecuta `DbCinema.sql` desde Workbench. El archivo crea las tablas y agrega datos de ejemplo. Impórtalo en una base vacía, ya que el script elimina y vuelve a crear tablas.

## Iniciar el backend localmente

Desde la carpeta raíz del proyecto, abre una terminal y ejecuta:

```powershell
cd cinema-backend
npm install
Copy-Item .env.example .env
notepad .env
```

En `cinema-backend/.env`, configura `DB_PASSWORD` con la contraseña de tu MySQL local. No subas `.env` a GitHub. Mantén MySQL Server iniciado y, desde `cinema-backend`, inicia la API:

```powershell
npm run dev
```

Resultado esperado: `Server is listening on port 4000`.

## Iniciar el frontend localmente

Abre otra terminal desde la carpeta raíz del proyecto y ejecuta:

```powershell
cd frontend/cliente
npm install
npm run dev
```

Abre la dirección que Vite indique, normalmente `http://localhost:5173`. Resultado esperado: la aplicación carga en el navegador y se comunica con la API en `http://localhost:4000`.

## Ejecutar las pruebas automatizadas

Desde la carpeta raíz del proyecto, ejecuta:

```powershell
cd frontend/cliente
npm install
npm test
```

Resultado esperado: 3 pruebas pasan y 0 fallan. Las pruebas cubren búsqueda por título, manejo de acentos y ausencia de coincidencias, y filtro por género.

## GitHub Actions

El flujo de `.github/workflows/ci.yml` se ejecuta al subir cambios a `main` y al abrir un pull request hacia `main`. Instala las dependencias del frontend, corre `npm test` y ejecuta `npm run build`. En GitHub, abre la pestaña **Actions** y busca una ejecución verde con el estado **Success**.

## Ejecutar con Docker

Asegúrate de que Docker Desktop esté abierto y muestre que el motor está activo. Si el backend o frontend local están ejecutándose, detenlos con `Ctrl+C` para liberar los puertos 4000 y 5173.

Desde la carpeta raíz del proyecto, crea la configuración local:

```powershell
Copy-Item docker.env.example docker.env
notepad docker.env
```

Cambia `MYSQL_ROOT_PASSWORD` en `docker.env` y guarda el archivo. No compartas ni subas `docker.env`; está excluido de Git.

Construye las imágenes e inicia MySQL, el backend y el frontend:

```powershell
docker compose --env-file docker.env up --build -d
docker compose --env-file docker.env ps
```

Resultado esperado: aparecen los servicios `db`, `backend` y `frontend`; la base de datos muestra `healthy`. Abre `http://localhost:5173`. La API está en `http://localhost:4000`. MySQL usa el puerto local `3307` para no chocar con una instalación local que use `3306`.

En el primer inicio, Docker crea la base `dbcinema` e importa `DbCinema.sql`. Los datos se conservan en el volumen `mysql_data`. Para ver los mensajes de los contenedores:

```powershell
docker compose --env-file docker.env logs -f db backend frontend
```

Presiona `Ctrl+C` para dejar de ver los mensajes; esto no detiene los contenedores. Para detener los servicios conservando la base:

```powershell
docker compose --env-file docker.env down
```

No uses `docker compose down -v` a menos que quieras borrar también el volumen con los datos de MySQL.