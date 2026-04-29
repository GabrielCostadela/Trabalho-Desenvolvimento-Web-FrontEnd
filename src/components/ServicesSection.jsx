
import CardServico from "./CardServico";
import { services } from "./icons";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="container-lg">
        <div className="row mb-5 text-center">
          <div className="col-12">
            <h2 className="fw-bold mb-3">Nossos Serviços</h2>
            <p className="lead text-muted">
              Conheça as soluções que transformarão seu negócio
            </p>
          </div>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <CardServico
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
              />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="row mt-5 pt-5">
          <div className="col-lg-8 mx-auto text-center">
            <div
              className="p-5 rounded-3"
              style={{
                background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
              }}
            >
              <h3 className="fw-bold mb-3">Pronto para começar?</h3>
              <p className="text-muted mb-4">
                Junte-se aos centenas de empresas que já estão transformando seu
                negócio com TechVault.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <button className="btn btn-primary btn-lg">
                  Iniciar Teste Grátis
                </button>
                <button className="btn btn-outline-primary btn-lg">
                  Agendar Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
