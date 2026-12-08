import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Button, Card, Form, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import cuervo from "../pages/imgs/cuervo.jpg";
import starwars from "../pages/imgs/starwars.jpg";
import avengers from "../pages/imgs/avengers_animated.png";
import forrestgump from "../pages/imgs/forrestgump.jpg";
import "./Cartelera.css";

const peliculas = [
  {
    id: "el-cuervo",
    titulo: "El Cuervo",
    genero: "Acción",
    clasificacion: "B-15",
    duracion: 102,
    sinopsis:
      "Eric Draven regresa para buscar justicia después de que él y su prometida son atacados.",
    imagen: cuervo,
  },
  {
    id: "star-wars",
    titulo: "Star Wars",
    genero: "Ciencia ficción",
    clasificacion: "A",
    duracion: 121,
    sinopsis:
      "Un joven granjero se une a una rebelión que lucha contra un poderoso imperio galáctico.",
    imagen: starwars,
  },
  {
    id: "avengers",
    titulo: "Avengers",
    genero: "Acción",
    clasificacion: "B",
    duracion: 143,
    sinopsis:
      "Un equipo de héroes se reúne para proteger la Tierra ante una amenaza extraordinaria.",
    imagen: avengers,
  },
  {
    id: "forrest-gump",
    titulo: "Forrest Gump",
    genero: "Drama",
    clasificacion: "B",
    duracion: 142,
    sinopsis:
      "Forrest recuerda los momentos que marcaron su vida y la relación que siempre tuvo con Jenny.",
    imagen: forrestgump,
  },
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
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);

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
                <Card.Text>{pelicula.sinopsis}</Card.Text>
                <div className="cartelera-meta">
                  <Badge bg="secondary">{pelicula.genero}</Badge>
                  <span>{pelicula.duracion} min</span>
                </div>
                <div className="cartelera-actions">
                  <Button
                    variant="outline-primary"
                    onClick={() => setPeliculaSeleccionada(pelicula)}
                  >
                    Ver detalles
                  </Button>
                  <Button variant="primary" onClick={() => navigate("/Sala")}>
                    Horarios
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </section>
      ) : (
        <p className="cartelera-empty" role="status">
          No se encontraron películas con esos filtros.
        </p>
      )}

      <Modal
        show={Boolean(peliculaSeleccionada)}
        onHide={() => setPeliculaSeleccionada(null)}
        centered
      >
        {peliculaSeleccionada && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{peliculaSeleccionada.titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p>{peliculaSeleccionada.sinopsis}</p>
              <dl className="cartelera-details">
                <div>
                  <dt>Género</dt>
                  <dd>{peliculaSeleccionada.genero}</dd>
                </div>
                <div>
                  <dt>Clasificación</dt>
                  <dd>{peliculaSeleccionada.clasificacion}</dd>
                </div>
                <div>
                  <dt>Duración</dt>
                  <dd>{peliculaSeleccionada.duracion} minutos</dd>
                </div>
              </dl>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setPeliculaSeleccionada(null)}>
                Cerrar
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setPeliculaSeleccionada(null);
                  navigate("/Sala");
                }}
              >
                Ver horarios
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </main>
  );
}

export default Cartelera;
