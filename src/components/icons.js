import { Cloud, Lock, Zap, BarChart3, Shield, Smartphone } from "lucide-react";
const services = [
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "Infraestrutura em nuvem escalável e confiável para suas aplicações.",
    features: ["Hospedagem segura", "Backup automático", "CDN global"],
  },
  {
    icon: Lock,
    title: "Segurança de Dados",
    description: "Proteção completa dos seus dados com criptografia de ponta.",
    features: ["Encriptação 256-bit", "Compliance LGPD", "Auditoria 24/7"],
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Otimização total para máxima velocidade e performance.",
    features: ["Load balancing", "Cache inteligente", "CDN otimizado"],
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Análises detalhadas para entender o comportamento de seus usuários.",
    features: [
      "Relatórios em tempo real",
      "Dashboard personalizado",
      "Insights AI",
    ],
  },
  {
    icon: Shield,
    title: "Proteção DDoS",
    description: "Defesa avançada contra ataques e ameaças de segurança.",
    features: [
      "Filtragem inteligente",
      "Proteção em camadas",
      "Resposta automática",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Soluções otimizadas para dispositivos móveis e responsivos.",
    features: ["Design responsivo", "App nativa", "Sincronização"],
  },
];

export { services };
