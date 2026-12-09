import { type Movie } from "../types/Movie";
import { IMAGE_BASE_URL } from "../tmdbService";

type MovieListProps = {
  movies: Movie[];
  savedIds: Set<number>;
  onAdd: (movie: Movie) => void;
  onRemove: (movieId: number) => void;
};

export function MovieList({ movies, savedIds, onAdd, onRemove }: MovieListProps) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {movies.map((movie) => {
        const isSaved = savedIds.has(movie.id);

        return (
          <li key={movie.id} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
            {movie.poster_path ? (
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={`Juliste: ${movie.title}`}
                width="92"
              />
            ) : (
              <div style={{ width: 92 }}>Ei julistetta</div>
            )}

            <div>
              <h3>
                {movie.title} ({movie.release_date?.slice(0, 4) || "?"})
              </h3>
              <p>Arvosana: {movie.vote_average.toFixed(1)} / 10</p>
              <p>{movie.overview || "Ei kuvausta saatavilla."}</p>

              {isSaved ? (
                <button type="button" onClick={() => onRemove(movie.id)}>
                  Poista lukulistalta
                </button>
              ) : (
                <button type="button" onClick={() => onAdd(movie)}>
                  Lisää lukulistalle
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}