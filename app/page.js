export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">ELLA WINDSOR</p>
        <h1>
          Elegance is not about appearance.
          <br />
          It’s about control, discipline, and vision.
        </h1>
        <p className="subtitle">Global Investor · Entrepreneur · Philanthropist</p>
        <p className="description">
          A quiet luxury personal website template with a clean editorial layout.
        </p>
        <a className="button" href="#about">Explore My World</a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          My name is Ella Windsor. I was raised between cultures — shaped by both
          Eastern discipline and Western independence.
        </p>
        <p>
          My journey has taken me from Shanghai to London, and across global
          markets.
        </p>
      </section>

      <section className="section">
        <h2>My Philosophy</h2>
        <div className="three-col">
          <div className="card">
            <span>01</span>
            <p>Security is built, not given.</p>
          </div>
          <div className="card">
            <span>02</span>
            <p>Clarity matters more than noise.</p>
          </div>
          <div className="card">
            <span>03</span>
            <p>The future is uncertain — preparation is everything.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Career Journey</h2>
        <div className="timeline">
          <div className="timeline-item">
            <strong>2010 — London</strong>
            <p>Started in private banking and wealth management.</p>
          </div>
          <div className="timeline-item">
            <strong>2016 — Capital Foundation</strong>
            <p>Built initial capital through early equity exit.</p>
          </div>
          <div className="timeline-item">
            <strong>2018 — United States</strong>
            <p>Expanded into entrepreneurship and international business.</p>
          </div>
          <div className="timeline-item">
            <strong>2022 — Strategic Growth</strong>
            <p>Focused on long-term brand building and lifestyle design.</p>
          </div>
        </div>
      </section>

      <section className="section soft">
        <h2>Lifestyle</h2>
        <div className="three-col">
          <div className="card">
            <h3>Wellness</h3>
            <p>Yoga · Meditation · Balance</p>
          </div>
          <div className="card">
            <h3>Travel</h3>
            <p>Europe · Asia · Cultural exploration</p>
          </div>
          <div className="card">
            <h3>Leisure</h3>
            <p>Golf · Diving · Reading</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Giving Back</h2>
        <p className="quote">
          Giving is not about how much you have. It’s about how many lives you can change.
        </p>
        <p>
          This section is designed as a clean charity story block and can be
          replaced with your own text and images.
        </p>
      </section>
    </main>
  );
}
