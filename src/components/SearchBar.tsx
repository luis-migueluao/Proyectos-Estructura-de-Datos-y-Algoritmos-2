import { useState } from "react";
import { Trie } from "../structures/Trie";

type Props = {
  trie: Trie;
  onSelectSong: (song: string) => void;
};

export default function SearchBar({
  trie,
  onSelectSong,
}: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    string[]
  >([]);

  const handleChange = (value: string) => {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    setResults(trie.suggestions(value));
  };

  return (
    <div className="search-bar">
      <h2>Buscar Canciones</h2>

      <input
        value={query}
        onChange={(e) =>
          handleChange(e.target.value)
        }
        placeholder="Buscar..."
      />

      <ul>
        {results.map((song) => (
          <li
            key={song}
            onClick={() =>
              onSelectSong(song)
            }
            style={{ cursor: "pointer" }}
          >
            {song}
          </li>
        ))}
      </ul>
    </div>
  );
}