import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Rodolacteos</h3>
            <p className="footer-description">
              Conectando o Brasil com soluções de transporte seguras, eficientes
              e confiáveis há mais de 20 anos.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                📘
              </a>
              <a href="#" aria-label="Instagram">
                📷
              </a>
              <a href="#" aria-label="LinkedIn">
                💼
              </a>
              <a href="#" aria-label="WhatsApp">
                💬
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Serviços</h4>
            <ul className="footer-links">
              <li>
                <a href="#servicos">Transporte Rodoviário</a>
              </li>
              <li>
                <a href="#servicos">Logística Integrada</a>
              </li>
              <li>
                <a href="#servicos">Entregas Expressas</a>
              </li>
              <li>
                <a href="#servicos">Transporte Interestadual</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Empresa</h4>
            <ul className="footer-links">
              <li>
                <a href="#sobre">Sobre Nós</a>
              </li>
              <li>
                <a href="#contato">Contato</a>
              </li>
              <li>
                <a href="#">Trabalhe Conosco</a>
              </li>
              <li>
                <a href="#">Política de Privacidade</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contato</h4>
            <div className="footer-contact">
              <p>📞 (11) 99999-9999</p>
              <p>📧 contato@rodolacteos.com.br</p>
              <p>
                📍 Rua dos Transportes, 123
                <br />
                São Paulo - SP
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 Rodolacteos. Todos os direitos reservados.</p>
            <div className="footer-bottom-links">
              <a href="#">Termos de Uso</a>
              <a href="#">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
