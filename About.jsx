export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__left">
            <h2 className="about__title">Your friendly neighborhood Figma expert</h2>
            <img className="about__photo" src="/images/profile.png" alt="Sanket Bagda" />
            <h3 className="about__name">SANKET BAGDA</h3>
            <div className="about__status">
              <span className="dot dot--sm" />
              Available for Hire
            </div>
          </div>
          <div className="about__right">
            <p>I'm Sanket Bagda, a UI/UX Designer and Product Designer who enjoys turning complex ideas into simple, intuitive, and engaging digital experiences.</p>
            <p>I combine design thinking, visual design, and AI-powered tools to explore ideas faster and create meaningful digital products.</p>
            <p className="gap-extra">I have completed my UI/UX and Graphic Design course at Arena Animation, followed by a 3-month internship at Qrolic Technologies.</p>
            <p>I've also completed 1–2 freelance projects, gaining practical experience in solving design challenges and creating user-focused solutions.</p>
            <p>Currently, I'm working as a Product Designer at Unacademy, where I'm continuing to grow my skills and contribute to designing impactful digital experiences.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
