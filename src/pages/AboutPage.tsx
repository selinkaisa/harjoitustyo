export function AboutPage() {
  return (
    <>
      <h1>Tietoja</h1>

      <p>
        Elokuvasivusto on opiskelijaprojekti. Sivustolla voi hakea elokuvia,
        tutustua niiden tietoihin ja tallentaa kiinnostavat elokuvat omalle
        katsomislistalle. Katsomislista säilyy tilillesi, kun kirjaudut sisään.
      </p>

      <h2>Tietolähde</h2>
      <p>
        Elokuvatiedot tulevat{' '}
        <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">
          The Movie Database (TMDB) -palvelusta
        </a>
        . This product uses the TMDB API but is not endorsed or certified by
        TMDB.
      </p>
    </>
  )
}