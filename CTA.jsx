import ArrowIcon from "./ArrowIcon";

export default function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta__bar">
          <div className="cta__icon">
            <img src="/images/tile-figma.svg" width="56" height="56" alt="" />
            <img className="skill__arrow" src="/images/figma-arrow.svg" alt="" />
          </div>
          <h4 className="cta__text">Already have a design  and want me to Redesign it on Figma?</h4>
          <a className="btn btn--cta" href="mailto:sanketbagda000@gmail.com">
            Let’s Talk <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
