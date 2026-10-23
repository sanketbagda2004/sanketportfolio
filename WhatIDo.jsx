const skills = [
  {
    title: "UX Design",
    items: ["User Research", "User Flows", "Wireframing", "Information Architecture", "Usability Thinking"],
    icons: (
      <div className="skill__icons">
        <img src="/images/tile-chatgpt.png" width="56" height="56" alt="" />
      </div>
    ),
  },
  {
    title: "UI Design",
    items: ["Visual Design", "Design Systems", "Responsive Design", "Typography", "Color & Layout"],
    icons: (
      <div className="skill__icons skill__icons--figma">
        <img src="/images/tile-figma.svg" width="56" height="56" alt="" />
        <img className="skill__arrow" src="/images/figma-arrow.svg" alt="" />
      </div>
    ),
  },
  {
    title: "AI-Assisted Design",
    items: ["AI Ideation", "Rapid Exploration", "AI Image Generation", "Content Generation", "Design Workflow Optimization"],
    icons: (
      <div className="skill__icons skill__icons--row">
        <img src="/images/tile-webflow.svg" width="56" height="56" alt="" />
        <img src="/images/tile-cube.svg" width="56" height="56" alt="" />
        <img src="/images/tile-gsap.svg" width="56" height="56" alt="" />
      </div>
    ),
  },
];

export default function WhatIDo() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title skills__title">What I Do</h2>
        <div className="skills__grid">
          {skills.map((s) => (
            <div className="skill" key={s.title}>
              {s.icons}
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
