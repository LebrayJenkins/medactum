function Sidebar() {
  return (
    <aside className="sidebar">
      <nav aria-label="Kommandokategorier">
        <h2>Kategorier</h2>

        <ul>
          <li><button type="button">Alla kommandon</button></li>
          <li><button type="button">Favoriter</button></li>
          <li><button type="button">Ambulans</button></li>
          <li><button type="button">Akutmottagning</button></li>
          <li><button type="button">Sårskador</button></li>
          <li><button type="button">Frakturer</button></li>
          <li><button type="button">Operation</button></li>
          <li><button type="button">Läkemedel</button></li>
          <li><button type="button">Återbesök</button></li>
          <li><button type="button">Psykologi</button></li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar