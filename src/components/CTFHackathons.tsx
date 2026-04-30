import { motion } from "motion/react";
import { Trophy, Flag, Calendar } from "lucide-react";
import { PhotoCarousel } from "./PhotoCarousel";

const activities = [
  {
    id: 1,
    title: "CTF-соревнования",
    description: "Участвовал в CTF от Альфа-Банка и ГИС-Холдинга. Решал задачи на криптографию, стеганографию, веб-эксплуатацию, OSINT и геолокацию.",
    icon: Flag,
    color: "primary",
    year: "2024",
    photos: ["/photos/alfa-ctf-1.webp", "/photos/alfa-ctf-2.webp", "/photos/gis-ctf-1.webp"]
  },
  {
    id: 2,
    title: "Хакатоны",
    description: 'Участвовал в хакатонах от Сбера: "Уральский код" (Екатеринбург) и "Импульс AI" (Нижний Новгород). Работал с API и нейросетями для обработки данных, разработка решений под дедлайн.',
    icon: Trophy,
    color: "accent",
    year: "2024-2025",
    photos: ["/photos/sber-ural-1.webp", "/photos/sber-ural-2.webp", "/photos/sber-ural-3.webp", "/photos/sber-impulse-1.webp"]
  },
  {
    id: 3,
    title: "Мероприятия и кейсы",
    description: "Посещаю IT-конференции, митапы и кейс-чемпионаты. Нетворкинг, решение бизнес-задач с реальными данными и презентация решений экспертам.",
    icon: Calendar,
    color: "secondary",
    year: "2023-2025",
    photos: ["/photos/event-1.webp", "/photos/event-2.webp", "/photos/event-3.webp", "/photos/case-1.webp", "/photos/case-2.webp"]
  }
];

export function CTFHackathons() {
  return (
    <section id="activities" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Активность
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Хакатоны, CTF-соревнования и постоянная практика
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-${activity.color}/30 hover:border-${activity.color}/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] group`}
            >
              <div className={`p-4 bg-${activity.color}/10 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
                <activity.icon className={`w-8 h-8 text-${activity.color}`} />
              </div>
              
              <div className={`text-xs text-${activity.color} font-mono mb-2`}>
                {activity.year}
              </div>
              
              <h3 className="text-xl font-bold mb-3 group-hover:text-${activity.color} transition-colors">
                {activity.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {activity.description}
              </p>
              
              {activity.photos && (
                <div className="mt-4">
                  <PhotoCarousel photos={activity.photos} title={activity.title} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
