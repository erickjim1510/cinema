import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import cuervo from "../pages/imgs/cuervo.jpg";
import starwars from "../pages/imgs/starwars.jpg";
import avengers from "../pages/imgs/avengers_animated.png";
import forrestgump from "../pages/imgs/forrestgump.jpg";
import "./Cartelera.css";

const peliculas = [
  { id: "el-cuervo", titulo: "El Cuervo", genero: "Acción", imagen: cuervo },
  { id: "star-wars", titulo: "Star Wars", genero: "Ciencia ficción", imagen: starwars },
  { id: "avengers", titulo: "Avengers", genero: "Acción", imagen: avengers },
  { id: "forrest-gump", titulo: "Forrest Gump", genero: "Drama", imagen: forrestgump },
];

const normalizarTexto = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function Cartelera() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");

  const generos = useMemo(
    () => [...new Set(peliculas.map((pelicula) => pelicula.genero))],
    []
  );

  const peliculasFiltradas = useMemo(() => {
    const tituloBuscado = normalizarTexto(busqueda);
    return peliculas.filter((pelicula) => {
      const coincideTitulo = normalizarTexto(pelicula.titulo).includes(tituloBuscado);
      const coincideGenero =
        generoSeleccionado === "Todos" || pelicula.genero === generoSeleccionado;

      return coincideTitulo && coincideGenero;
    });
  }, [busqueda, generoSeleccionado]);

  return (
    <main className="cartelera-page">
      <header className="cartelera-header">
        <h1>Cartelera</h1>
        <p>Busca una película por su título.</p>
      </header>

      <section className="cartelera-filters" aria-label="Filtros de películas">
        <Form.Group controlId="buscar-pelicula">
          <Form.Label>Buscar por título</Form.Label>
          <Form.Control
            type="search"
            placeholder="Ej. Star Wars"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="filtrar-genero">
          <Form.Label>Género</Form.Label>
          <Form.Select
            value={generoSeleccionado}
            onChange={(event) => setGeneroSeleccionado(event.target.value)}
          >
            <option value="Todos">Todos los géneros</option>
            {generos.map((genero) => (
              <option key={genero} value={genero}>
                {genero}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      </section>

      {peliculasFiltradas.length > 0 ? (
        <section className="card-container" aria-label="Películas disponibles">
          {peliculasFiltradas.map((pelicula) => (
            <Card key={pelicula.id}>
              <Card.Img variant="top" src={pelicula.imagen} alt={`Póster de ${pelicula.titulo}`} />
              <Card.Body>
                <Card.Title>{pelicula.titulo}</Card.Title>
                <Button variant="primary" onClick={() => navigate("/Sala")}>
                  Horarios
                </Button>
              </Card.Body>
            </Card>
          ))}
        </section>
      ) : (
        <p className="cartelera-empty" role="status">
          No se encontraron películas con ese título.
        </p>
      )}
    </main>
  );
}

export default Cartelera;
