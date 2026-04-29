import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
} from "react-bootstrap";
import { Graph } from "./models/Graph";
import { Person } from "./models/Person";
import { City } from "./models/City";
import { GraphView } from "./components/GraphView";

function App() {
  const [graph] = useState(new Graph());
  const [graphData, setGraphData] = useState<any>(null);

  const [mode, setMode] = useState("city");

  // inputs
  const [cityName, setCityName] = useState("");
  const [personName, setPersonName] = useState("");
  const [age, setAge] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // búsqueda
  const [searchCity, setSearchCity] = useState("");
  const [result, setResult] = useState<{ name: string; age: number }[]>([]);

  const refreshGraph = () => {
    setGraphData({
      nodes: [...graph.nodes],
      links: [...graph.links],
    });
  };

  const handleAddCity = () => {
    if (!cityName) return;
    graph.addCity(new City(cityName));
    setCityName("");
    refreshGraph();
  };

  const handleAddPerson = () => {
    if (!personName || !age || !selectedCity) return;

    graph.addPerson(
      new Person(personName, Number(age), selectedCity)
    );

    setPersonName("");
    setAge("");
    setSelectedCity("");
    refreshGraph();
  };

  const handleSearch = () => {
    const people = graph.getPeopleByCity(searchCity);
    setResult(people.map((p) => ({ name: p.name, age: p.age })));
  };

  // 🔥 BOTÓN EJEMPLO
  const loadExample = () => {
    graph.addCity(new City("Cali"));
    graph.addCity(new City("Bogota"));
    graph.addCity(new City("Medellin"));

    graph.addPerson(new Person("Luis", 22, "Cali"));
    graph.addPerson(new Person("Ana", 25, "Bogota"));
    graph.addPerson(new Person("Carlos", 30, "Cali"));
    graph.addPerson(new Person("Sofia", 28, "Medellin"));

    refreshGraph();
  };

  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">Challenge 10 - Luis Miguel Cruz</h1>

      {/* BOTÓN EJEMPLO */}
      <Row className="mb-3">
        <Col md="auto">
          <Button variant="dark" onClick={loadExample}>
            Cargar Ejemplo
          </Button>
        </Col>
      </Row>

      {/* SELECTOR MODO */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="city">Crear Ciudad</option>
            <option value="person">Crear Persona</option>
          </Form.Select>
        </Col>
      </Row>

      {/* FORM */}
      {mode === "city" ? (
        <Row className="mb-3">
          <Col md={4}>
            <Form.Control
              placeholder="Nombre de la ciudad"
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
            />
          </Col>
          <Col md="auto">
            <Button onClick={handleAddCity}>
              Agregar Ciudad
            </Button>
          </Col>
        </Row>
      ) : (
        <Row className="mb-3">
          <Col md={3}>
            <Form.Control
              placeholder="Nombre"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
            />
          </Col>

          <Col md={2}>
            <Form.Control
              type="number"
              placeholder="Edad"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </Col>

          <Col md={3}>
            <Form.Select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="">Ciudad de residencia</option>
              {graph.cities.map((c, i) => (
                <option key={i} value={c.name}>
                  {c.name}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col md="auto">
            <Button onClick={handleAddPerson}>
              Agregar Persona
            </Button>
          </Col>
        </Row>
      )}

      {/* BÚSQUEDA EN EL GRAFO */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Select
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
          >
            <option value="">Buscar personas en ciudad</option>
            {graph.cities.map((c, i) => (
              <option key={i} value={c.name}>
                {c.name}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md="auto">
          <Button variant="info" onClick={handleSearch}>
            Buscar en Grafo
          </Button>
        </Col>
      </Row>

      {/* RESULTADO */}
      {result.length > 0 && (
        <div>
          <h5>Personas en {searchCity}:</h5>
          <ul>
            {result.map((person, i) => (
              <li key={i}>{person.name} - {person.age} años</li>
            ))}
          </ul>
        </div>
      )}

      {/* GRAFO */}
      {graphData && graphData.nodes.length > 0 && (
        <GraphView key={graphData.nodes.length} data={graphData} />
      )}
    </Container>
  );
}

export default App;