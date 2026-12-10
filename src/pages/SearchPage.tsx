import { MovieList } from '../components/MovieList'
import { type Movie } from '../types/Movie'

type SearchPageProps = {
  query: string
  onQueryChange: (value: string) => void
  onSearch: (event: React.SubmitEvent<HTMLFormElement>) => void
  movies: Movie[]
  searching: boolean
  searched: boolean
  error: string
  savedIds: Set<number>
  onAdd: (movie: Movie) => void
  onRemove: (movieId: number) => void
}

export function SearchPage({
  query,
  onQueryChange,
  onSearch,
  movies,
  searching,
  searched,
  error,
  savedIds,
  onAdd,
  onRemove,
}: SearchPageProps) {
  return (
    <>
      <h1>Hae elokuvia</h1>

      <form onSubmit={onSearch}>
        <label htmlFor="search">Elokuvan nimi</label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Esim. Matrix"
        />
        <button type="submit" disabled={searching}>
          {searching ? 'Haetaan...' : 'Hae'}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}
      {searched && movies.length === 0 && <p>Ei hakutuloksia.</p>}

      <MovieList
        movies={movies}
        savedIds={savedIds}
        onAdd={onAdd}
        onRemove={onRemove}
      />
    </>
  )
}