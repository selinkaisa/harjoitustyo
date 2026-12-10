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
import { Header, type View } from './components/Header'
import { SearchPage } from './pages/SearchPage'
import { WatchlistPage } from './pages/WatchlistPage'
import { AboutPage } from './pages/AboutPage'
import { ReportsPage } from './pages/ReportsPage'
import { type Movie } from './types/Movie'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [view, setView] = useState<View>('search')

  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [searching, setSearching] = useState(false)
  const [searched, setSearched] = useState(false)
  const [searchError, setSearchError] = useState('')

  const [watchlist, setWatchlist] = useState<Movie[]>([])
  const [actionError, setActionError] = useState('')


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setAuthLoading(false)
    })
    return () => unsubscribe()
  }, [])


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
    setSearchError('')

    try {
      const results = await searchMovies(query.trim())
      setMovies(results)
      setSearched(true)
    } catch {
      setSearchError('Haku epäonnistui. Yritä uudelleen.')
    } finally {
      setSearching(false)
    }
  }

  async function handleAdd(movie: Movie) {
    if (!user) return
    setActionError('')
    try {
      await addToWatchlist(user.uid, movie)
    } catch {
      setActionError('Tallennus epäonnistui. Yritä uudelleen.')
    }
  }

  async function handleRemove(movieId: number) {
    if (!user) return
    setActionError('')
    try {
      await removeFromWatchlist(user.uid, movieId)
    } catch {
      setActionError('Poisto epäonnistui. Yritä uudelleen.')
    }
  }

  if (authLoading) return <p>Tarkistetaan kirjautumista...</p>
  if (!user) return <LoginForm />

  const savedIds = new Set(watchlist.map((movie) => movie.id))

  return (
    <>
      <Header
        current={view}
        onNavigate={setView}
        userEmail={user.email}
        onLogout={logout}
      />

      <main id="main-content" tabIndex={-1}>
        {actionError && <p role="alert">{actionError}</p>}

        {view === 'search' && (
          <SearchPage
            query={query}
            onQueryChange={setQuery}
            onSearch={handleSearch}
            movies={movies}
            searching={searching}
            searched={searched}
            error={searchError}
            savedIds={savedIds}
            onAdd={handleAdd}
            onRemove={handleRemove}
          />
        )}

        {view === 'watchlist' && (
          <WatchlistPage
            movies={watchlist}
            onAdd={handleAdd}
            onRemove={handleRemove}
          />
        )}

        {view === 'about' && <AboutPage />}
        {view === 'reports' && <ReportsPage />}
      </main>
    </>
  )
}

export default App