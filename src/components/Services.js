import React from "react";
import "./Services.css";

function Services() {
  const services = [
    {
      icon: "🚛",
      title: "Transporte Rodoviário",
      description:
        "Soluções completas para transporte rodoviário de cargas, com frota moderna e rastreamento em tempo real.",
      features: ["Frota própria", "Rastreamento GPS", "Seguro total"],
    },
    {
      icon: "📦",
      title: "Logística Integrada",
      description:
        "Gestão completa da cadeia logística, desde o armazenamento até a entrega final ao cliente.",
      features: ["Armazenagem", "Distribuição", "Controle de estoque"],
    },
    {
      icon: "⚡",
      title: "Entregas Expressas",
      description:
        "Serviço de entregas urgentes com garantia de prazo e acompanhamento personalizado.",
      features: ["Same day", "24h úteis", "Emergencial"],
    },
    {
      icon: "🌍",
      title: "Transporte Interestadual",
      description:
        "Conectamos todo o país com nossos serviços de transporte interestadual seguro e eficiente.",
      features: [
        "Cobertura nacional",
        "Rotas otimizadas",
        "Documentação completa",
      ],
    },
  ];

  return (
    <section id="servicos" className="services section">
      <div className="container">
        <h2 className="section-title">Nossos Serviços</h2>
        <p className="section-subtitle">
          Oferecemos soluções completas em transporte e logística para atender
          todas as suas necessidades
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card fade-in-up">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>✓ {feature}</li>
                ))}
              </ul>
              <button className="btn btn-secondary service-btn">
                Saiba Mais
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
