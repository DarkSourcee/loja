import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5">
      <div className="container">
        <div className="row">

          <div className="col-md-3 mb-4">
            <h4 className="text-warning fw-bold mb-2">7 Caminhos</h4>
            <p>
              Loja especializada em artigos de Umbanda, espiritualidade e produtos para rituais,
              proteção e equilíbrio espiritual.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Institucional</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/sobre" className="footer-link">Sobre nós</Link>
              </li>
              <li><a href="#" className="footer-link">Política de privacidade</a></li>
              <li><a href="#" className="footer-link">Termos de uso</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Atendimento</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/contato" className="footer-link">Fale conosco</Link>
              </li>
              <li><a href="#" className="footer-link">Dúvidas frequentes</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Redes sociais</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Instagram</a></li>
              <li><a href="#" className="footer-link">Facebook</a></li>
              <li><a href="#" className="footer-link">WhatsApp</a></li>
            </ul>
          </div>

        </div>

        <div className="text-center border-top border-secondary pt-3 mt-3 small text-muted">
          © 2026 7 Caminhos — Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
}

export default Footer;