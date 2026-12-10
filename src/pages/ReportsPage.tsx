export function ReportsPage() {
  return (
    <>
      <h1>Raportit</h1>

      <h2>Saavutettavuus</h2>
      <p>
        Sivuston saavutettavuutta testattiin julkaistulla sivulla kahdella
        työkalulla: Lighthouse (Chromen kehittäjätyökalut, mobiilitila) ja
        WAVE (WebAIM). Testattu näkymä oli kirjautumissivu, koska muut
        näkymät ovat kirjautumisen takana.
      </p>

      <table>
        <caption>Saavutettavuustestin tulokset</caption>
        <thead>
          <tr>
            <th scope="col">Työkalu</th>
            <th scope="col">Tulos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Lighthouse (mobiili)</th>
            <td>Accessibility 100/100</td>
          </tr>
          <tr>
            <th scope="row">WAVE</th>
            <td>
              0 virhettä, 0 kontrastivirhettä, 0 hälytystä. AIM-pisteet 10/10.
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Saavutettavuus on huomioitu jo suunnitteluvaiheessa: sivulla on
        "Siirry sisältöön" -linkki, valikossa merkitään aktiivinen näkymä
        (aria-current), kohdistus näkyy selvästi näppäimistöllä,
        värikontrastit ylittävät WCAG-rajat sekä vaalealla että tummalla
        teemalla, kuvilla on vaihtoehtoiset tekstit ja virheilmoitukset
        luetaan ruudunlukijalle (role="alert"). Automaattiset työkalut
        löytävät vain osan ongelmista.
      </p>

      <h2>Responsiivisuus</h2>
      <p>
        Sivuston toimivuutta testattiin eri näyttökokoilla. Sivusto toimi
        hyvin sekä kapealla että leveällä näytöllä: sisältö mukautuu
        näytön leveyteen, elokuvakortit taittuvat tarvittaessa ja
        valikkonapit siirtyvät useammalle riville.
      </p>
      <p>
        Parannettavaa: välejä ja marginaaleja (padding) voisi vielä hioa
        eri kokoluokissa, jotta ulkoasu olisi tasaisempi ja tilankäyttö
        tehokkaampaa.
      </p>

      <h2>Selaintestaus</h2>
      <p>
        Sivusto testattiin kolmella yleisellä selaimella. Jokaisessa
        selaimessa kirjautuminen, elokuvien haku ja lukulistan käyttö
        toimivat odotetusti.
      </p>

      <table>
        <caption>Selaintestauksen tulokset</caption>
        <thead>
          <tr>
            <th scope="col">Selain</th>
            <th scope="col">Tulos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Google Chrome</th>
            <td>Toimii täydellisesti</td>
          </tr>
          <tr>
            <th scope="row">Microsoft Edge</th>
            <td>Toimii täydellisesti</td>
          </tr>
          <tr>
            <th scope="row">Mozilla Firefox</th>
            <td>Toimii täydellisesti</td>
          </tr>
        </tbody>
      </table>

      <h2>Latautumisaika</h2>
      <p>
        Latautumisaikaa mitattiin Lighthousella julkaistulta sivulta
        mobiilitilassa (emuloitu Moto G Power, hidas 4G -rajoitus).
      </p>

      <table>
        <caption>Lighthouse: latautumisaikamittarit</caption>
        <thead>
          <tr>
            <th scope="col">Mittari</th>
            <th scope="col">Tulos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Performance</th>
            <td>92/100</td>
          </tr>
          <tr>
            <th scope="row">First Contentful Paint</th>
            <td>2,1 s</td>
          </tr>
          <tr>
            <th scope="row">Largest Contentful Paint</th>
            <td>3,0 s</td>
          </tr>
          <tr>
            <th scope="row">Total Blocking Time</th>
            <td>0 ms</td>
          </tr>
          <tr>
            <th scope="row">Cumulative Layout Shift</th>
            <td>0,002</td>
          </tr>
          <tr>
            <th scope="row">Speed Index</th>
            <td>2,1 s</td>
          </tr>
        </tbody>
      </table>

      <p>
        Latautumisaika on kohtuullinen myös hitaalla yhteydellä. Sivu ei
        jumitu (blocking time 0 ms) eikä sisältö siirry latautuessa
        (layout shift 0,002). Suurimman elementin näkyminen kestää 3,0
        sekuntia, mikä on hieman Googlen 2,5 sekunnin suositusrajan
        yläpuolella. Parannettavaa löytyi vähän: Lighthouse ehdotti
        käyttämättömän JavaScriptin vähentämistä (noin 159 KiB), mikä
        johtuu pääosin Firebase-kirjastosta, sekä pidempiä
        välimuistiaikoja, mikä riippuu GitHub Pages -palvelun asetuksista.
        Lisäksi mittaustulokseen vaikutti selaimen tallentama data
        (IndexedDB), ja tulokset vaihtelevat mittauskerroittain.
      </p>
    </>
  )
}