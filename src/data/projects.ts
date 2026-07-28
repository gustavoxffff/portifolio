export interface Project {
  name: string;
  description: string;
  stack: string[];
  link: string;
}

export const projects: Project[] = [
  {
    name: "httpc",
    description: "Servidor HTTP básico escrito em C com sys/socket. Projeto de estudo de protocolos de rede e programação de baixo nível em sistemas Unix.",
    stack: ["C", "Linux", "sys/socket"],
    link: "https://github.com/gustavoxffff/httpc",
  },
  {
    name: "tcc-sga",
    description: "Sistema Gerenciador de Ambulância — TCC completo com backend em FastAPI e frontend React. Gestão de frota, chamados e alocação de ambulâncias.",
    stack: ["Python", "FastAPI", "Peewee", "React", "TailwindCSS", "PostgreSQL"],
    link: "https://github.com/gustavoxffff/tcc-sga",
  },
  {
    name: "rinhaback",
    description: "API backend construída em Java com Spring e Gradle para o desafio Rinha de Backend. Otimizada para concorrência e performance com Docker.",
    stack: ["Java", "Spring", "Gradle", "Docker", "PostgreSQL"],
    link: "https://github.com/gustavoxffff/rinhaback",
  },
];
