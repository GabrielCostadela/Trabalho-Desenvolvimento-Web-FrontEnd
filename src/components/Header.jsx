import  { useState } from "react";
import { Menu, X } from "lucide-react";
import logoImage from "../assets/logo.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container-lg">
        <a
          className="navbar-brand fw-bold"
          href="#home"
        >
          <img
            src={logoImage}
            alt="TechVault Logo"
            style={{ height: "44px", width: "auto", objectFit: "contain" }}
          />
        </a>
        <button className="navbar-toggler" type="button" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <nav className="navbar-nav ms-auto gap-3">
            <a className="nav-link" href="#home">
              Home
            </a>
            <a className="nav-link" href="#services">
              Serviços
            </a>
            <a className="nav-link" href="#features">
              Recursos
            </a>
            <a className="nav-link" href="#contact">
              Contato
            </a>
            <button className="btn btn-primary btn-sm">Começar</button>
          </nav>
        </div>
      </div>
    </header>
  );
}
