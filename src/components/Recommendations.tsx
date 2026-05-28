type Props = {
  selectedSong: string;
  recommendations: string[];
};

export default function Recommendations({
  selectedSong,
  recommendations,
}: Props) {
  return (
    <div className="recommendations">
      <h2>Recomendaciones</h2>

      {!selectedSong ? (
        <p>Selecciona una canción</p>
      ) : (
        <>
          <h3>{selectedSong}</h3>

          {recommendations.length > 0 ? (
            <ul>
              {recommendations.map((song) => (
                <li key={song}>{song}</li>
              ))}
            </ul>
          ) : (
            <p>
              No hay recomendaciones
              disponibles
            </p>
          )}
        </>
      )}
    </div>
  );
}