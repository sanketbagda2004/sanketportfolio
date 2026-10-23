import ArrowIcon from "./ArrowIcon";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__pill-wrap">
          <span className="hero__pill">UI/Ux and Graphic Designer</span>
        </div>
        <h1 className="hero__title">
          Sanket Bagda
          <br />
          UI/UX and Graphic Designer
        </h1>
        <p className="hero__text">
          UI/UX Designer crafting digital experiences that feel simple, intuitive &amp; memorable — with Figma, AI tools and modern design workflows.
        </p>
        <div className="hero__buttons">
          <a className="btn btn--see" href="#work">
            See Work <ArrowIcon />
          </a>
          <a className="btn btn--talk" href="mailto:sanketbagda000@gmail.com">
            Let’s Talk
          </a>
        </div>
        <div className="hero__spacer" />
      </div>
    </section>
  );
}
