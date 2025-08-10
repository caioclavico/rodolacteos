import React from "react";
import "./Hero.css";
import truckHero from "../assets/truck-hero.png";

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-background"></div>
      <div className="container">
        <div className="hero-main">
          <div className="hero-content fade-in-up">
            <h1 className="hero-title">
              Transportes de <span className="highlight">Confiança</span>
            </h1>
            <p className="hero-subtitle">
              A Rodolacteos é sua parceira ideal para soluções completas em
              transporte. Com mais de 20 anos de experiência, oferecemos
              serviços seguros e pontuais para toda a região.
            </p>
            <div className="hero-buttons">
              <a href="#contato" className="btn btn-primary">
                Solicitar Orçamento
              </a>
              <a href="#servicos" className="btn btn-secondary">
                Nossos Serviços
              </a>
            </div>
          </div>
          <div className="hero-image fade-in-up">
            <img
              src={truckHero}
              alt="Carreta Rodolacteos - Transporte de Qualidade"
              className="truck-image"
            />
          </div>
        </div>
      </div>
      <div className="hero-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>10+</h3>
              <p>Anos de Experiência</p>
            </div>
            <div className="stat-item">
              <h3>1000+</h3>
              <p>Clientes Satisfeitos</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Suporte Disponível</p>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <p>Segurança Garantida</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
