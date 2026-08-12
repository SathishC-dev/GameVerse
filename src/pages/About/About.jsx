export default function About() {
  return (
    <main className="wrap">
      <div className="page-head">
        <h1>About GameVerse</h1>
        <p>GameVerse is a free-to-play games discovery hub, built on top of the open FreeToGame API — plus a handful of playable mini-games for when you just need five minutes of fun.</p>
      </div>

      <section className="section">
        <div className="about-grid">
          <div className="about-card">
            <h3>Live Catalog</h3>
            <p>Every game listed is pulled live from the FreeToGame API — titles, genres, platforms, screenshots, and system requirements all stay current.</p>
          </div>
          <div className="about-card">
            <h3>Your Wishlist</h3>
            <p>Save any title with a tap of the heart icon. Your wishlist is stored locally in your browser, no account required.</p>
          </div>
          <div className="about-card">
            <h3>Play Zone</h3>
            <p>Snake, Tic Tac Toe, Dino Runner, and Flappy Bird — four lightweight games built right into the site, no downloads needed.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="promo">
          <div className="promo-title">BUILT FOR GAMERS</div>
          <div className="promo-sub">by_ people who play too much</div>
        </div>
      </section>
    </main>
  );
}
