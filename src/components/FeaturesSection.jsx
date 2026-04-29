
import { Check } from "lucide-react";
import { feedbacks } from "./feedbacks";
import { benefits } from "./beneficios";

export default function FeaturesSection() {

  return (
    <section id="features" className="section-padding bg-light-custom">
      <div className="container-lg">
        {/* Stats Section */}
        <div className="row mb-5 text-center">
          <div className="col-12 mb-5">
            <h2 className="fw-bold">Por que escolher TechVault?</h2>
            <p className="text-muted lead">
              Conheça os números que comprovam nossa excelência
            </p>
          </div>
          {feedbacks.map((feedback, index) => (
            <div key={index} className="col-md-6 col-lg-3 mb-4">
              <div className="p-4">
                <h3
                  className="fw-bold"
                  style={{ color: "#6366f1", fontSize: "2.5rem" }}
                >
                  {feedback.number}
                </h3>
                <p className="text-muted mb-0">{feedback.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="row align-items-center mt-5 pt-5">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h3 className="fw-bold mb-4">Diferenciais da Plataforma</h3>
            <p className="text-muted mb-4">
              Nossa solução foi desenvolvida com foco em eficiência, segurança e
              experiência do usuário. Descubra como podemos impulsionar seu
              negócio.
            </p>
            <div className="list-group list-group-flush">
              {benefits.map((benefit, index) => (
                <div key={index} className="list-group-item border-0 ps-0 py-3">
                  <div className="d-flex align-items-start">
                    <Check
                      size={20}
                      className="text-success me-3 shrink-0 mt-1"
                    />
                    <span className="fw-500">{benefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
                borderRadius: "1rem",
                padding: "3rem",
                color: "white",
                textAlign: "center",
                minHeight: "400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>💡</div>
                <h4 className="fw-bold">Transforme seu Negócio</h4>
                <p className="opacity-90">
                  Com TechVault, você tem acesso às melhores soluções
                  tecnológicas do mercado, sempre atualizado e pronto para
                  crescer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
