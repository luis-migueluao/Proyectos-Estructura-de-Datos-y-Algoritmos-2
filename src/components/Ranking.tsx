import type { SongNode } from "../structures/Heap";

type Props = {
  songs: SongNode[];
  onSelectSong: (song: string) => void;
};

export default function Ranking({ songs, onSelectSong }: Props) {
  return (
    <div className="ranking">
      <h2>TOP Canciones</h2>

      {songs.map((song, index) => (
        <div
          key={song.title}
          className="card"
          onClick={() => onSelectSong(song.title)}
          style={{ cursor: "pointer" }}
        >
          <div className="card-info">
            <h3>
              #{index + 1} {song.title}
            </h3>
            <p style={{ color: "#a7a7a7", fontSize: "0.85rem", marginTop: "2px" }}>
              {song.artist}
            </p>
          </div>

          <p style={{ marginLeft: "auto" }}>
            Reproducciones: {song.plays}
          </p>
        </div>
      ))}
    </div>
  );
}