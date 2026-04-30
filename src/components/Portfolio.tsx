import { motion } from "motion/react";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Legal Monitor API",
    description: "Занимался созданием базы данных: анализировал и структурировал 1000+ юридических статей из официальных источников для RAG-системы. Настроил DevOps-инфраструктуру проекта с Docker, CI/CD и интеграцией GigaChat AI.",
    tags: ["Data Analysis", "Database", "Python", "Docker", "DevOps", "Legal Tech"],
    category: "DevOps",
    gradient: "from-primary to-secondary"
  },
  {
    id: 2,
    title: "Хакатон «Новое IT»",
    description: "Full-stack разработка и DevOps: создал сайт-платформу хакатона с нуля и развернул на VPS. Настроил SSL-сертификаты, reverse proxy, production-окружение и мониторинг. Полный цикл от кода до продакшена.",
    tags: ["React", "TypeScript", "DevOps", "SSL", "VPS", "Nginx", "Full-Stack"],
    category: "DevOps",
    gradient: "from-secondary to-accent"
  },
  {
    id: 3,
    title: "Full-Stack Ops Automation",
    description: "Enterprise-grade DevOps автоматизация: полный цикл Infrastructure as Code с Terraform, Ansible, CI/CD. Настроил мониторинг (Prometheus/Grafana), безопасность (SSL/TLS), алертинг в Telegram и blue-green деплой.",
    tags: ["Terraform", "Ansible", "CI/CD", "Prometheus", "Grafana", "IaC", "DevOps"],
    category: "DevOps",
    gradient: "from-accent to-primary"
  },
  {
    id: 4,
    title: "SkyStream",
    description: "Агрегатор цен на авиабилеты: сбор данных с нескольких источников, создание API сервера и базовой визуализации. Работа с HTTP запросами, парсинг JSON данных и организация хранения информации.",
    tags: ["Node.js", "API", "Data Collection", "HTTP", "JSON", "JavaScript"],
    category: "Data Pipelines",
    gradient: "from-primary to-accent"
  },
  {
    id: 5,
    title: "PlaceToMess",
    description: "🚧 В РАЗРАБОТКЕ | Современный enterprise мессенджер с real-time общением, видео профилями, аудио сообщениями и мощной admin панелью. Full-stack разработка с Socket.IO, MongoDB и красивой архитектурой.",
    tags: ["Node.js", "React", "MongoDB", "Socket.IO", "Real-time", "Full-Stack"],
    category: "DevOps",
    gradient: "from-secondary to-primary"
  }
];

const categories = ["Все", "Data Pipelines", "DevOps", "ML", "MLOps"];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Все");

  const filteredProjects = activeCategory === "Все"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 px-4 relative" id="projects">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Портфолио
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-lg transition-all duration-300 font-mono ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(56,189,248,0.5)]'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted border border-border hover:border-primary/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <div className="h-full p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] flex flex-col">
                <div className={`h-32 rounded-xl bg-gradient-to-br ${project.gradient} mb-4 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                  <div className="text-6xl font-bold text-white/20">
                    {project.id}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/30 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {(project.id === 2 || project.id === 5) && (
                    <a 
                      href={project.id === 2 ? "https://www.molodezh-59.ru/" : "/photos/placetomess-demo.webp"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-all duration-300 flex items-center justify-center gap-2 text-sm border border-primary/30 hover:border-primary/50"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  )}
                  <a 
                    href={
                      project.id === 1 
                        ? "https://github.com/Mayzic/sber-legal-monitor" 
                        : project.id === 2 
                          ? "https://github.com/Mayzic/newIT"
                          : project.id === 3
                            ? "https://github.com/Mayzic/full-stack-ops-automation"
                            : project.id === 4
                              ? "https://github.com/Mayzic/skystream"
                              : "https://github.com/placetomess/placetomess"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${project.id === 1 ? 'flex-1' : project.id === 2 ? 'flex-1' : 'flex-1'} px-4 py-2 bg-muted/50 text-foreground rounded-lg hover:bg-muted transition-all duration-300 flex items-center justify-center gap-2 text-sm border border-border hover:border-primary/50`}
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
