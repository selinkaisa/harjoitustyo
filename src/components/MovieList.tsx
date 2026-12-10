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
    <ul className="movie-list">
      {movies.map((movie) => {
        const isSaved = savedIds.has(movie.id);

        return (
          <li key={movie.id} className="movie-card">
            {movie.poster_path ? (
              <img
                className="poster"
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={`Juliste: ${movie.title}`}
                width="342"
                height="513"
                loading="lazy"
              />
            ) : (
              <div className="poster poster-missing">Ei julistetta</div>
            )}

            <div className="movie-info">
              <h3>
                {movie.title} ({movie.release_date?.slice(0, 4) || "?"})
              </h3>
              <p>Arvosana: {movie.vote_average.toFixed(1)} / 10</p>
              <p>{movie.overview || "Ei kuvausta saatavilla."}</p>

              {isSaved ? (
                <button type="button" onClick={() => onRemove(movie.id)}>
                  Poista katsomislistalta
                </button>
              ) : (
                <button type="button" onClick={() => onAdd(movie)}>
                  Lisää katsomislistalle
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}