const normalizarTexto = (texto = "") =>
  String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export function filtrarPeliculas(peliculas, busqueda = "", generoSeleccionado = "Todos") {
  const tituloBuscado = normalizarTexto(busqueda);

  return peliculas.filter((pelicula) => {
    const coincideTitulo = normalizarTexto(pelicula.titulo).includes(tituloBuscado);
    const coincideGenero =
      generoSeleccionado === "Todos" || pelicula.genero === generoSeleccionado;

    return coincideTitulo && coincideGenero;
  });
}
