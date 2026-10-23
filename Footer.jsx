export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__top">
          <p className="footer__text">From with India</p>
          <h2 className="footer__title">LET'S CREATE SOMETHING MEANINGFUL.</h2>
          <div className="footer__contact">
            <p className="footer__text">Got a question?</p>
            <a href="mailto:sanketbagda000@gmail.com" className="footer__text footer__link">
              <span>Email to</span> sanketbagda000@gmail.com
            </a>
            <a href="tel:+919913278593" className="footer__text footer__link">
              <span>Chat via</span> +91 99132 78593
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="footer__legal">
            <span className="footer__text">© 2026 Sanket Bagda</span>
            <a href="#" className="footer__text">Terms &amp; Privacy</a>
          </div>
          <div className="footer__badges">
            <img src="/images/footer-badge-1.png" height="24" alt="" />
            <img src="/images/footer-badge-2.png" height="24" alt="" />
          </div>
          <div className="footer__social">
            <a href="#" aria-label="Instagram"><img src="/images/icon-instagram.svg" width="24" height="24" alt="" /></a>
            <a href="#" aria-label="Social"><img src="/images/icon-social.svg" width="20" height="20" alt="" /></a>
            <a href="https://wa.me/919913278593" aria-label="WhatsApp"><img src="/images/icon-whatsapp.svg" width="24" height="24" alt="" /></a>
            <a href="tel:+919913278593" aria-label="Phone"><img src="/images/icon-phone.svg" width="24" height="24" alt="" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
