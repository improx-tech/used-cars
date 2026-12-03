import { OPERATIONS_PILLARS } from '../data/siteData';

export default function Operations() {
  return (
    <section className="section-white border-top" id="operations">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">OUR OPERATIONS</p>
            <h2>FOUR PILLARS OF LOT &amp; BACK-OFFICE EXECUTION</h2>
          </div>
        </div>

        <div className="ops-editorial-grid">
          {OPERATIONS_PILLARS.map((pillar) => (
            <article className="ops-cell reveal" key={pillar.index}>
              <div className="ops-media">
                <img src={pillar.image} alt={pillar.alt} loading="lazy" />
              </div>
              <div className="ops-body">
                <span className="cell-index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p className="cell-summary">{pillar.summary}</p>
                <ul className="cell-list">
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
