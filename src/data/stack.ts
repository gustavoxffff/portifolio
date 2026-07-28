export interface StackLayer {
  layer: string;
  technologies: string[];
}

export const stack: StackLayer[] = [
  {
    layer: "baixo nível",
    technologies: ["C", "Linux", "Bash", "sys/socket"],
  },
  {
    layer: "backend",
    technologies: ["Python", "FastAPI", "Java", "Spring", "Peewee", "Gradle"],
  },
  {
    layer: "infra & dados",
    technologies: ["PostgreSQL", "Redis", "Docker", "Git"],
  },
  {
    layer: "IA & automação",
    technologies: [
      "Agentes Autônomos",
      "IA Conversacional",
      "Prompt Engineering",
      "Automação WhatsApp",
      "Pipelines de Dados",
    ],
  },
];
