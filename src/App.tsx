import { useEffect, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth, logout } from './authService'
import LoginForm from './LoginForm'
import { searchMovies } from './tmdbService'
import {
  addToWatchlist,
  removeFromWatchlist,
  subscribeToWatchlist,
} from './watchlistService'
import { MovieList } from './components/MovieList'
import { type Movie } from './types/Movie'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)

  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const [watchlist, setWatchlist] = useState<Movie[]>([])

  // Seurataan kirjautumista
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setAuthLoading(false)
    })
    return () => unsubscribe()
  }, [])

  // Seurataan kirjautuneen käyttäjän lukulistaa reaaliajassa
  useEffect(() => {
    if (!user) return

    const unsubscribe = subscribeToWatchlist(user.uid, setWatchlist)
    return () => {
      unsubscribe()
      setWatchlist([])
    }
  }, [user])

  async function handleSearch(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return

    setSearching(true)
    setError('')

    try {
      const results = await searchMovies(query.trim())
      setMovies(results)
      setSearched(true)
    } catch {
      setError('Haku epäonnistui. Yritä uudelleen.')
    } finally {
      setSearching(false)
    }
  }

  async function handleAdd(movie: Movie) {
    if (!user) return
    try {
      await addToWatchlist(user.uid, movie)
    } catch {
      setError('Tallennus epäonnistui. Yritä uudelleen.')
    }
  }

  async function handleRemove(movieId: number) {
    if (!user) return
    try {
      await removeFromWatchlist(user.uid, movieId)
    } catch {
      setError('Poisto epäonnistui. Yritä uudelleen.')
    }
  }

  if (authLoading) return <p>Tarkistetaan kirjautumista...</p>
  if (!user) return <LoginForm />

  const savedIds = new Set(watchlist.map((movie) => movie.id))

  return (
    <main>
      <h1>Elokuvasivusto</h1>
      <p>Kirjautunut: {user.email}</p>
      <button type="button" onClick={logout}>Kirjaudu ulos</button>

      <form onSubmit={handleSearch}>
        <label htmlFor="search">Hae elokuvaa</label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Esim. Matrix"
        />
        <button type="submit" disabled={searching}>
          {searching ? 'Haetaan...' : 'Hae'}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}

      <h2>Hakutulokset</h2>
      {searched && movies.length === 0 && <p>Ei hakutuloksia.</p>}
      <MovieList
        movies={movies}
        savedIds={savedIds}
        onAdd={handleAdd}
        onRemove={handleRemove}
      />

      <h2>Oma lukulista</h2>
      {watchlist.length === 0 && <p>Lukulistasi on tyhjä.</p>}
      <MovieList
        movies={watchlist}
        savedIds={savedIds}
        onAdd={handleAdd}
        onRemove={handleRemove}
      />
    </main>
  )
}

export default App