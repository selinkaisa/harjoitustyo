import { useEffect, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth, logout } from './authService'
import LoginForm from './LoginForm'
import { searchMovies } from './tmdbService'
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

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setAuthLoading(false)
    })
    return () => unsubscribe()
  }, [])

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

  if (authLoading) return <p>Tarkistetaan kirjautumista...</p>
  if (!user) return <LoginForm />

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
      {searched && movies.length === 0 && <p>Ei hakutuloksia.</p>}

      <MovieList movies={movies} />
    </main>
  )
}

export default App