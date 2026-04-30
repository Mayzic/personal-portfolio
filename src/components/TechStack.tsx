import { motion } from "motion/react";

const techStack = {
  "Data Engineering": [
    "Python",
    "SQL",
    "API Development",
    "Data Processing",
    "JSON",
    "HTTP Requests"
  ],
  "DevOps & Cloud": [
    "Docker",
    "Docker Compose",
    "Coolify",
    "Linux",
    "Terraform",
    "CI/CD",
    "Tunneling",
    "Reverse Proxy"
  ],
  "Infrastructure": [
    "VPS",
    "Self-hosting",
    "Nginx",
    "SSH",
    "SSL/TLS",
    "Firewall"
  ],
  "AI & Tools": [
    "Windsurf",
    "Claude Code",
    "Figma AI Pro",
    "Cursor",
    "GigaChat API",
    "RAG Systems"
  ],
  "Machine Learning": [
    "Local AI Models",
    "Vector Databases",
    "Knowledge Bases",
    "AI Integration",
    "Data Analysis"
  ],
  "Databases": [
    "PostgreSQL",
    "MongoDB",
    "ChromaDB",
    "Database Design",
    "Data Modeling"
  ]
};

export function TechStack() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Технологический стек
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(techStack).map(([category, technologies], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-border"
            >
              <h3 className="text-xl font-bold mb-4 text-primary font-mono">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + techIndex * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                    className="px-4 py-2 bg-muted/50 text-foreground rounded-lg border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-default font-mono text-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
