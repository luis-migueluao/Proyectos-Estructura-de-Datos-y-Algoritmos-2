import { useMemo, useState } from "react";

import SearchBar from "./components/SearchBar";
import Ranking from "./components/Ranking";
import Recommendations from "./components/Recommendations";

import { Trie } from "./structures/Trie";
import { MaxHeap, type SongNode } from "./structures/Heap";
import { Graph } from "./structures/Graph";

import { songs } from "./data/Songs";

function App() {

  const [selectedSong, setSelectedSong] =
    useState("");


  // TRIE

  const trie = useMemo(() => {
    const t = new Trie();

    songs.forEach((song) =>
      t.insert(song.title)
    );

    return t;
  }, []);

  // HEAP 

  const ranking = useMemo(() => {
    const heap = new MaxHeap();
    songs.forEach((song) => heap.insert(song.title, song.artist, song.plays));

    const result: SongNode[] = [];
    while (true) {
      const max = heap.extractMax();
      if (!max) break;
      result.push(max);
    }
    return result;
  }, []);

  // GRAPH

  const graph = useMemo(() => {
    const g = new Graph();

    songs.forEach((song) =>
      g.addSong(song.title)
    );

    songs.forEach((song) => {
      song.related.forEach((r) =>
        g.addConnection(song.title, r)
      );
    });

    return g;
  }, []);


  const recommendations = useMemo(() => {
    if (!selectedSong) return [];
    return graph.recommend(selectedSong);
  }, [selectedSong, graph]);

  return (
    <div className="dashboard">
      <h1>
        PARCIAL3 - CRUZ MALDONADO LUIS MIGUEL
      </h1>

      <SearchBar
        trie={trie}
        onSelectSong={setSelectedSong}
      />

      <Ranking
        songs={ranking}
        onSelectSong={setSelectedSong}
      />

      <Recommendations
        selectedSong={selectedSong}
        recommendations={
          recommendations
        }
      />
    </div>
  );
}

export default App;