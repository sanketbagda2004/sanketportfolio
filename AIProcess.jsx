const steps = [
  { n: "01", t: "Research", img: "/images/step-research.svg" },
  { n: "02", t: "Ideation", img: "/images/step-ideation.svg" },
  { n: "03", t: "Wireframing", img: "/images/step-wireframing.svg" },
  { n: "04", t: "Prototype", img: "/images/step-prototype.svg" },
  { n: "05", t: "UI Design", img: "/images/coins.png", coins: true },
];

export default function AIProcess() {
  return (
    <section className="ai">
      <div className="container">
        <h2 className="section-title ai__title">DESIGNING WITH AI, WITHOUT LOSING THE HUMAN TOUCH.</h2>
        <div className="ai__grid">
          {steps.map((s) => (
            <div className="ai__card" key={s.n}>
              <img className={s.coins ? "ai__img ai__img--coins" : "ai__img"} src={s.img} alt="" />
              <p className="ai__num">{s.n}</p>
              <p className="ai__name">{s.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
