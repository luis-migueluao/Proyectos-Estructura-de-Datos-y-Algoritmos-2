import { Graph } from "../models/Graph";
import { Person } from "../models/Person";
import { City } from "../models/City";

export const createGraph = () => {
  const graph = new Graph();

  // 🏙️ ciudades
  graph.addCity(new City("Cali"));
  graph.addCity(new City("Bogota"));
  graph.addCity(new City("Medellin"));

  // 👤 personas
  graph.addPerson(new Person("Luis", 22, "Cali"));
  graph.addPerson(new Person("Ana", 25, "Bogota"));
  graph.addPerson(new Person("Carlos", 30, "Cali"));
  graph.addPerson(new Person("Sofia", 28, "Medellin"));

  return graph;
};