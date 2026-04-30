import * as Dialog from "@radix-ui/react-dialog";
import { X, GraduationCap, Award, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CertificatesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const certificates = [
  {
    id: 1,
    title: "Яндекс Лицей",
    subtitle: "Основы программирования на Python | Д24",
    year: "2024",
    icon: GraduationCap,
    color: "primary",
    link: "/certificates/yandex-python-d24.pdf"
  },
  {
    id: 2,
    title: "DevOps простым языком",
    subtitle: "Матвей Чудневцев, Михаил Новичихин (Stepik)",
    year: "2025",
    icon: Award,
    color: "secondary",
    link: "/certificates/devops.pdf"
  },
  {
    id: 3,
    title: "Docker простым языком",
    subtitle: "Матвей Чудневцев, Михаил Новичихин (Stepik) — в процессе",
    year: "2025",
    icon: Award,
    color: "accent",
    link: null
  },
  {
    id: 4,
    title: "Анализ данных",
    subtitle: "Специализация Яндекс Лицея | Весна 25/26 — в процессе",
    year: "2025-2026",
    icon: GraduationCap,
    color: "primary",
    link: null
  },
  {
    id: 5,
    title: "Альфа-Будущее",
    subtitle: "Онлайн-практика по анализу данных",
    year: "2025",
    icon: Award,
    color: "accent",
    link: "/certificates/alfa-practice.pdf"
  },
  {
    id: 6,
    title: "Диплом ГУАП",
    subtitle: "Ожидается...",
    year: "2026",
    icon: Award,
    color: "secondary",
    link: null
  }
];

export function CertificatesModal({ isOpen, onClose }: CertificatesModalProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 backdrop-blur-xl bg-card/95 rounded-2xl border border-primary/30 shadow-[0_0_50px_rgba(56,189,248,0.3)] z-50"
              >
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Дипломы и сертификаты
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: cert.id * 0.1 }}
                      className={`p-4 backdrop-blur-xl bg-${cert.color}/10 rounded-xl border border-${cert.color}/30 hover:border-${cert.color}/50 transition-all duration-300 flex items-center gap-4 group`}
                    >
                      <div className={`p-3 bg-${cert.color}/20 rounded-xl`}>
                        <cert.icon className={`w-6 h-6 text-${cert.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold">{cert.title}</div>
                        <div className="text-sm text-muted-foreground">{cert.subtitle}</div>
                        <div className={`text-xs text-${cert.color} mt-1 font-mono`}>{cert.year}</div>
                      </div>
                      {cert.link ? (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-muted rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground px-2 py-1 bg-muted/50 rounded">Скоро</span>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted/30 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground text-center">
                    Другие сертификаты и достижения будут добавлены здесь
                  </p>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
