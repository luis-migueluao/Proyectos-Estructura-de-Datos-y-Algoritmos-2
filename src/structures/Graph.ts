// src/structures/Graph.ts

export class Graph {
  private adjacencyList: Map<
    string,
    string[]
  >;

  constructor() {
    this.adjacencyList =
      new Map();
  }

  addSong(song: string): void {
    if (
      !this.adjacencyList.has(song)
    ) {
      this.adjacencyList.set(
        song,
        []
      );
    }
  }

  addConnection(
    song1: string,
    song2: string
  ): void {

    if (
      !this.adjacencyList.has(song1)
    ) {
      this.addSong(song1);
    }

    if (
      !this.adjacencyList.has(song2)
    ) {
      this.addSong(song2);
    }

    const song1Connections =
      this.adjacencyList.get(song1)!;

    const song2Connections =
      this.adjacencyList.get(song2)!;

    // evita duplicados
    if (
      !song1Connections.includes(
        song2
      )
    ) {
      song1Connections.push(song2);
    }

    if (
      !song2Connections.includes(
        song1
      )
    ) {
      song2Connections.push(song1);
    }
  }

  recommend(song: string): string[] {
    return (
      this.adjacencyList.get(song) ||
      []
    );
  }
}