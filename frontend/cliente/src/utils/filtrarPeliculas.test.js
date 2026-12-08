import assert from "node:assert/strict";
import test from "node:test";
import { filtrarPeliculas } from "./filtrarPeliculas.js";

const peliculas = [
  { titulo: "Star Wars", genero: "Ciencia ficción" },
  { titulo: "Forrest Gump", genero: "Drama" },
  { titulo: "El Cuervo", genero: "Acción" },
];

test("encuentra una película por una parte del título sin importar mayúsculas", () => {
  assert.deepEqual(filtrarPeliculas(peliculas, "STAR"), [peliculas[0]]);
});

test("ignora acentos al buscar y devuelve lista vacía si no hay coincidencias", () => {
  assert.deepEqual(filtrarPeliculas([{ titulo: "Película Azul", genero: "Drama" }], "pelicula"), [
    { titulo: "Película Azul", genero: "Drama" },
  ]);
  assert.deepEqual(filtrarPeliculas(peliculas, "Toy Story"), []);
});

test("filtra películas por género", () => {
  assert.deepEqual(filtrarPeliculas(peliculas, "", "Drama"), [peliculas[1]]);
});
