import { MovieList } from '../components/MovieList'
import { type Movie } from '../types/Movie'

type WatchlistPageProps = {
  movies: Movie[]
  onAdd: (movie: Movie) => void
  onRemove: (movieId: number) => void
}

export function WatchlistPage({ movies, onAdd, onRemove }: WatchlistPageProps) {
  const savedIds = new Set(movies.map((movie) => movie.id))

  return (
    <>
      <h1>Oma katsomislista</h1>

      {movies.length === 0 && (
        <p>Katsomislistasi on tyhjä. Hae elokuvia ja lisää ne listalle.</p>
      )}

      <MovieList
        movies={movies}
        savedIds={savedIds}
        onAdd={onAdd}
        onRemove={onRemove}
      />
    </>
  )
}