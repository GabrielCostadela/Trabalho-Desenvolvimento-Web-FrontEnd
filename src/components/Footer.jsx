import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-5" style={{ color: "white" }}>
      <div className="container-lg">
        <div className="row mb-5">
          {/* About */}
          <div className="col-md-6 col-lg-3 mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">TechVault</h5>
            <p className="small" style={{ color: "white" }}>
              Soluções tecnológicas inovadoras para transformar seu negócio.
              Confiamos em tecnologia, inovação e excelência.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-6 col-lg-3 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">Navegação</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a
                  href="#home"
                  className="text-decoration-none small"
                  style={{ color: "white" }}
                >
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#services"
                  className="text-decoration-none small"
                  style={{ color: "white" }}
                >
                  Serviços
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#features"
                  className="text-decoration-none small"
                  style={{ color: "white" }}
                >
                  Recursos
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#contact"
                  className="text-decoration-none small"
                  style={{ color: "white" }}
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-6 col-lg-3 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">Contato</h6>
            <div
              className="d-flex align-items-center small mb-2"
              style={{ color: "white" }}
            >
              <Mail size={16} className="me-2" />
              <span>contato@techvault.com</span>
            </div>
            <div
              className="d-flex align-items-center small mb-2"
              style={{ color: "white" }}
            >
              <Phone size={16} className="me-2" />
              <span>(11) 9999-9999</span>
            </div>
            <div
              className="d-flex align-items-center small"
              style={{ color: "white" }}
            >
              <MapPin size={16} className="me-2" />
              <span>São Paulo, SP</span>
            </div>
          </div>

          {/* Social */}
          <div className="col-md-6 col-lg-3">
            <h6 className="fw-bold mb-3">Redes Sociais</h6>
            <div className="d-flex gap-2">
              <a
                href="#"
                className="btn btn-outline-secondary btn-sm rounded-circle p-0"
                style={{
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                🐙
              </a>
              <a
                href="#"
                className="btn btn-outline-secondary btn-sm rounded-circle p-0"
                style={{
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                in
              </a>
              <a
                href="#"
                className="btn btn-outline-secondary btn-sm rounded-circle p-0"
                style={{
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                𝕏
              </a>
            </div>
          </div>
        </div>

        <hr className="bg-secondary" />

        {/* Bottom */}
        <div className="row align-items-center" style={{ color: "white" }}>
          <div className="col-md-6" style={{ color: "white" }}>
            <p className="small mb-0" style={{ color: "white" }}>
              © 2024 TechVault. Todos os direitos reservados.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="small">
              <p
                href="#"
                className="text-decoration-none me-3"
                style={{ color: "white" }}
              >
                Site desenvolvido pelos alunos: Gabriel Costadela e Gilvan Guimarães, para a disciplina de Desenvolvimento Web FrontEnd
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
