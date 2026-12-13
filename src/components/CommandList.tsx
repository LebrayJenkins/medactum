function CommandList() {
  return (
    <main className="command-list">
      <h2>Alla kommandon</h2>

      <input
        type="search"
        placeholder="Sök efter kommando..."
        aria-label="Sök efter kommando"
      />

      <article className="command-card">
        <h3>Kontrollera puls</h3>
        <p>/me kontrollerar patientens puls</p>
        <button type="button">Kopiera</button>
      </article>
    </main>
  )
}

export default CommandList