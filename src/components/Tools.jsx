import { TOOLS_STACK } from '../data/siteData';

export default function Tools() {
  return (
    <section className="section-white border-top" id="tools">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">TOOLS WE HAVE EXPERIENCE IN</p>
            <h2>NATIVE FLUENCY ACROSS YOUR DEALERSHIP STACK</h2>
          </div>
          <p className="section-note">
            Seamless execution inside the platforms your dealership already relies on.
          </p>
        </div>

        <div className="tools-card-grid">
          {TOOLS_STACK.map((tool) => (
            <article className="tool-card reveal" key={tool.name}>
              <span className="tool-cat">{tool.category}</span>
              <h3 className="tool-name">{tool.name}</h3>
              <p className="tool-desc">{tool.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
