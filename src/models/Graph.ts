import { Person } from "./Person";
import { City } from "./City";

export class Graph {
  nodes: any[] = [];
  links: any[] = [];

  people: Person[] = [];
  cities: City[] = [];

  addCity(city: City) {
    if (this.cities.find(c => c.name === city.name)) return;

    this.cities.push(city);

    this.nodes.push({
      id: city.name,
      color: "blue",
    });
  }

  addPerson(person: Person) {
    const cityExists = this.cities.find(c => c.name === person.city);
    if (!cityExists) return;

    this.people.push(person);

    this.nodes.push({
      id: person.name,
      color: "green",
    });

    this.links.push({
      source: person.name,
      target: person.city,
    });
  }

  getPeopleByCity(cityName: string): Person[] {
    return this.people.filter(p => p.city === cityName);
  }
}