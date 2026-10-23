const links = [
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Process", "#process"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__brand">
          <img className="nav__logo" src="/images/logo.png" alt="Sanket Bagda logo" />
          <span className="nav__brand-text">
            <span className="nav__name">Sanket Bagda</span>
            <img className="nav__scribble" src="/images/logo-underline.svg" alt="" />
          </span>
        </a>
        <nav className="nav__links">
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="nav__cta">
          <span className="dot" />
          Let’s Talk
        </a>
      </div>
    </header>
  );
}
