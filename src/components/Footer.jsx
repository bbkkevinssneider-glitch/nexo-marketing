import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div className="footer-left">
          <h3 className="footer-heading">Ubicación y Datos de Contacto</h3>
          <p className="footer-address">Kr 2 C N 4-38<br/>Soacha, Cundinamarca</p>
        </div>
        <div className="footer-col">
          <h4 className="footer-col-title">SOCIAL</h4>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Behance</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-col-title">CONTACTO</h4>
          <ul>
            <li><a href="tel:+573229031417">+57 322 903 1417</a></li>
            <li><a href="mailto:kevinsb1003@gmail.com">kevinsb1003@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-logo">
          <span className="logo-icon">◈</span>
          <div>
            <span className="logo-nexo">NEXO</span>
            <span className="logo-marketing"> MARKETING</span>
          </div>
        </div>
        <p className="footer-copy">© 2026 Nexo Marketing. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer