import { WHY_US_ITEMS } from '../data/siteData';

export default function WhyUs() {
  return (
    <section className="section-obsidian" id="why-us">
      <div className="container">
        <div className="axiom-header center">
          <p className="eyebrow copper">WHY US</p>
          <h2>BUILT FOR SPEED, ACCURACY &amp; MARGIN</h2>
          <p className="axiom-sub">
            Skip months of recruiting and software training. Deploy a specialized automotive
            operations team immediately.
          </p>
        </div>

        <div className="why-editorial-grid">
          {WHY_US_ITEMS.map((item) => (
            <div className="why-col reveal" key={item.kicker}>
              <span className="why-kicker">{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
