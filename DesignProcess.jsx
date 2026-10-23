const steps = [
  ["UNDERSTAND", "Frame the problem, audience and business goals."],
  ["RESEARCH", "Study users, competitors and context."],
  ["DEFINE", "Turn insights into a clear design direction."],
  ["EXPLORE", "Rapid concepts, including AI-assisted exploration."],
  ["DESIGN", "Craft high-fidelity screens and systems."],
  ["TEST", "Validate with users and refine the details."],
];

export default function DesignProcess() {
  return (
    <section className="process" id="process">
      <div className="container">
        <h2 className="section-title">DESIGN PROCESS</h2>
        <div className="process__list">
          {steps.map(([t, d]) => (
            <div className="process__item" key={t}>
              <p className="process__t">{t}</p>
              <p className="process__d">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
