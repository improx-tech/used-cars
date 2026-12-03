export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-media">
        <img
          src="/assets/hero-studio.jpg"
          alt="Studio lit performance coupe"
          className="hero-img"
        />
        <div className="hero-scrim" />
      </div>

      <div className="hero-content">
        <a href="#hero" className="hero-brand" aria-label="Improx Technologies Home">
          <img
            src="/assets/improx-logo.png"
            alt="Improx Technologies"
            className="hero-logo"
          />
        </a>
        <p className="eyebrow light">USED CAR DEALERSHIP OPERATIONS</p>
        <h1>
          THE NEXT STANDARD
          <br />
          OF DEALERSHIP OPS
        </h1>
        <p className="hero-sub">
          Trained automotive staff across inventory, titling, merchandising, and back-office.
          Save up to 70% operating cost with quick onboarding in 42–72 hours.
        </p>
        <div className="hero-actions">
          <a href="#operations" className="btn-sharp btn-white">
            EXPLORE OPERATIONS
          </a>
          <a href="#contact" className="btn-sharp btn-ghost-white">
            LAUNCH IN 42–72 HRS
          </a>
        </div>
      </div>
    </section>
  );
}
