const rows = [
  { dir: "left", start: -346, items: [1, 2, 3, 4] },
  { dir: "right", start: -418, items: [5, 6, 7, 8] },
  { dir: "left", start: -346, items: [9, 10, 11, 12] },
];

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="work__box">
        <div className="work__head">
          <h2>A taste of what I can do for you</h2>
          <p>Check what I made - this is worth a thousand words about me.</p>
        </div>
        <div className="work__rows">
          {rows.map((row, i) => (
            <div className="work__row" key={i}>
              <div
                className={`work__track work__track--${row.dir}`}
                style={{ "--start": `${row.start}px` }}
              >
                {[...row.items, ...row.items].map((n, idx) => (
                  <div className="work__card" key={idx}>
                    <img src={`/images/project-${n}.png`} alt={`Project ${n}`} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
