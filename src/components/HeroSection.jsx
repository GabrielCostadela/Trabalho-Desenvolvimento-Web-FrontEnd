
import { ArrowRight } from "lucide-react";
import heroImage from "../assets/ChatGPT Image 29 de abr. de 2026, 20_11_14.png";

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container-lg">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="fw-bold mb-4 display-4">
              Soluções Tecnológicas Inovadoras
            </h1>
            <p className="lead mb-4 opacity-90">
              Transforme seu negócio com nossas soluções digitais de ponta.
              Oferecemos tecnologia escalável, segura e confiável para empresas
              de todos os tamanhos.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <button className="btn btn-light btn-lg fw-bold">
                Começar Agora{" "}
                <ArrowRight
                  className="ms-2"
                  style={{ display: "inline" }}
                  size={20}
                />
              </button>
              <button className="btn btn-outline-light btn-lg fw-bold">
                Saber Mais
              </button>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="text-center">
              <div
                style={{
                  width: "100%",
                  margin: 'auto',
                  height: "clamp(250px, 70vw, 550px)",
                  overflow: "hidden"
                }}
              >
                <img 
                  src={heroImage} 
                  alt="Soluções Tecnológicas" 
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
