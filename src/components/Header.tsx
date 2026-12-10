export type View = 'search' | 'watchlist' | 'about'

type HeaderProps = {
  current: View
  onNavigate: (view: View) => void
  userEmail: string | null
  onLogout: () => void
}

const items: { id: View; label: string }[] = [
  { id: 'search', label: 'Haku' },
  { id: 'watchlist', label: 'Lukulista' },
  { id: 'about', label: 'Tietoja' },
]

export function Header({ current, onNavigate, userEmail, onLogout }: HeaderProps) {
  return (
    <header>
      <a href="#main-content">Siirry sisältöön</a>

      <nav aria-label="Päävalikko">
        <ul style={{ display: 'flex', gap: '0.5rem', listStyle: 'none', padding: 0 }}>
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={current === item.id ? 'page' : undefined}
                style={{ fontWeight: current === item.id ? 'bold' : 'normal' }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <p>Kirjautunut: {userEmail}</p>
      <button type="button" onClick={onLogout}>Kirjaudu ulos</button>
    </header>
  )
}