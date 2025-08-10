import React from "react";
import "./About.css";

function About() {
  return (
    <section id="sobre" className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Sobre a Rodolacteos</h2>
            <p className="about-description">
              Fundada há mais de duas décadas, a Rodolacteos nasceu do sonho de
              oferecer soluções de transporte que realmente fizessem a diferença
              na vida de nossos clientes. Começamos como uma pequena empresa
              familiar e hoje somos referência no setor.
            </p>
            <p className="about-description">
              Nossa missão é conectar pessoas e empresas através de serviços de
              transporte seguros, pontuais e confiáveis. Investimos
              constantemente em tecnologia e capacitação para manter nosso
              padrão de excelência.
            </p>

            <div className="about-values">
              <div className="value-item">
                <h4>🎯 Missão</h4>
                <p>
                  Conectar o Brasil com soluções de transporte eficientes e
                  seguras.
                </p>
              </div>
              <div className="value-item">
                <h4>👁️ Visão</h4>
                <p>
                  Ser a empresa de transportes mais confiável e inovadora do
                  país.
                </p>
              </div>
              <div className="value-item">
                <h4>❤️ Valores</h4>
                <p>
                  Segurança, pontualidade, transparência e compromisso com o
                  cliente.
                </p>
              </div>
            </div>
          </div>

          <div className="about-image">
            <div className="image-placeholder">
              <div className="truck-illustration">🚚</div>
              <h3>20+ Anos</h3>
              <p>de experiência no mercado</p>
            </div>
          </div>
        </div>

        <div className="achievements">
          <h3 className="achievements-title">Nossos Diferenciais</h3>
          <div className="achievements-grid">
            <div className="achievement-item">
              <div className="achievement-icon">🏆</div>
              <h4>Certificações ISO</h4>
              <p>Qualidade certificada internacionalmente</p>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">🛡️</div>
              <h4>Seguro Total</h4>
              <p>100% das cargas seguradas</p>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">📱</div>
              <h4>Tecnologia</h4>
              <p>Sistema de rastreamento em tempo real</p>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">🌱</div>
              <h4>Sustentabilidade</h4>
              <p>Frota eco-friendly e práticas sustentáveis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
