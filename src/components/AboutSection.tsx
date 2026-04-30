import { motion } from "motion/react";
import { Database, Server, BrainCircuit } from "lucide-react";

const aboutCards = [
  {
    icon: Database,
    title: "Data Engineering",
    description: "Создаю системы сбора и обработки данных, разрабатываю API для работы с информацией. Работаю с базами данных, оптимизирую процессы хранения и анализирую данные с помощью SQL."
  },
  {
    icon: Server,
    title: "DevOps",
    description: "Автоматизирую CI/CD процессы, контейнеризирую приложения с Docker, разворачиваю сервисы на Coolify и VPS. Работаю с Linux, настраиваю туннелирование и self-hosting решения."
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning",
    description: "Работаю с локальными нейронными сетями, изучаю RAG-системы для поиска информации. Интегрирую AI модели в проекты, создаю базы знаний и настраиваю интеллектуальную обработку данных."
  }
];

export function AboutSection() {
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Чем я занимаюсь
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] group"
            >
              <div className="mb-4 p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors duration-300">
                <card.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
