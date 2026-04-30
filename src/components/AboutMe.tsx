import { motion } from "motion/react";
import { MapPin, GraduationCap, Briefcase, Award } from "lucide-react";
import { useState } from "react";
import { CertificatesModal } from "./CertificatesModal";

export function AboutMe() {
  const [isCertificatesOpen, setIsCertificatesOpen] = useState(false);

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-8 p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-border">
              <div className="w-full aspect-[3/4] max-w-[280px] mx-auto bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-2xl mb-6 overflow-hidden border-2 border-primary/30">
                {/* Замени src на путь к своей фотографии */}
                <img
                  src="/photo.jpg"
                  alt="Павел Шумков"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center text-6xl text-primary/40 font-bold">ПШ</div>';
                  }}
                />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Павел Шумков
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-xl border border-primary/30">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground">Локация</div>
                    <div className="text-sm font-mono">Санкт-Петербург</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-xl border border-secondary/30">
                  <GraduationCap className="w-5 h-5 text-secondary flex-shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground">Образование</div>
                    <div className="text-sm font-mono">ГУАП</div>
                    <div className="text-xs text-muted-foreground mt-1">Яндекс Лицей — Основы Python | Д24</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-accent/10 rounded-xl border border-accent/30">
                  <Briefcase className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground">Специализация</div>
                    <div className="text-sm font-mono">Радиоэлектронные системы и комплексы</div>
                  </div>
                </div>

                <button
                  onClick={() => setIsCertificatesOpen(true)}
                  className="w-full p-3 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl border border-primary/30 hover:border-primary/50 transition-all duration-300 flex items-center gap-3 group"
                >
                  <Award className="w-5 h-5 text-primary flex-shrink-0" />
                  <div className="text-left">
                    <div className="text-sm font-mono group-hover:text-primary transition-colors">Дипломы и сертификаты</div>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-border">
              <h3 className="text-2xl font-bold mb-4 text-primary">О себе</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Студент ГУАП в Санкт-Петербурге. Специализируюсь на построении надёжных
                и масштабируемых data-пайплайнов с фокусом на DevOps-практиках и
                современной облачной инфраструктуре.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Владею Python для разработки ETL-процессов, имею опыт работы с Docker,
                CI/CD и мониторингом. Разворачивал приложения на VPS через Coolify,
                работал с Linux, настраивал туннелирование и reverse proxy.
                Есть опыт работы с Big Data: проходил онлайн-практику с реальными данными (SQL, аналитика).
              </p>
            </div>

            <div className="p-6 backdrop-blur-xl bg-card/50 rounded-2xl border border-border">
              <h3 className="text-2xl font-bold mb-4 text-secondary">Цели и развитие</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ищу позицию Data Engineer / DevOps инженера. Готов к задачам по построению
                data пайплайнов, настройке инфраструктуры и автоматизации процессов.
                Работаю над end-to-end data платформой — разрабатываю личный мессенджер
                с полным циклом от сбора сообщений до аналитики.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <CertificatesModal
        isOpen={isCertificatesOpen}
        onClose={() => setIsCertificatesOpen(false)}
      />
    </section>
  );
}
