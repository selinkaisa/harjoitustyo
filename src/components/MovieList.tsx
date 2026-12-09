import { type Movie } from "../types/Movie";
import { IMAGE_BASE_URL } from "../tmdbService";

type MovieListProps = {
  movies: Movie[];
};

export function MovieList({ movies }: MovieListProps) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {movies.map((movie) => (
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
          </div>
        </li>
      ))}
    </ul>
  );
}