import * as Dialog from "@radix-ui/react-dialog";
import { X, Mail, Phone, MapPin, Github, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {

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
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 backdrop-blur-xl bg-card/95 rounded-2xl border border-primary/30 shadow-[0_0_50px_rgba(56,189,248,0.3)] z-50"
              >
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Свяжитесь со мной
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <X className="w-6 h-6" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <a
                    href="mailto:shumkov.pasha@list.ru"
                    className="p-4 backdrop-blur-xl bg-primary/10 rounded-xl border border-primary/30 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] flex items-center gap-3 group"
                  >
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    <div>
                      <div className="text-xs sm:text-xs text-muted-foreground">Email</div>
                      <div className="text-xs sm:text-sm font-mono group-hover:text-primary transition-colors break-all">
                        shumkov.pasha@list.ru
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+79222572429"
                    className="p-3 sm:p-4 backdrop-blur-xl bg-secondary/10 rounded-xl border border-secondary/30 hover:border-secondary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] flex items-center gap-2 sm:gap-3 group"
                  >
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                    <div>
                      <div className="text-xs sm:text-xs text-muted-foreground">Телефон</div>
                      <div className="text-xs sm:text-sm font-mono group-hover:text-secondary transition-colors">
                        +7 (922) 257-24-29
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://github.com/Mayzic"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 sm:p-4 backdrop-blur-xl bg-accent/10 rounded-xl border border-accent/30 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] flex items-center gap-2 sm:gap-3 group"
                  >
                    <Github className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    <div>
                      <div className="text-xs sm:text-xs text-muted-foreground">GitHub</div>
                      <div className="text-xs sm:text-sm font-mono group-hover:text-accent transition-colors">
                        github.com/Mayzic
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://t.me/Hippo_lilka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 sm:p-4 backdrop-blur-xl bg-primary/10 rounded-xl border border-primary/30 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] flex items-center gap-2 sm:gap-3 group"
                  >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    <div>
                      <div className="text-xs sm:text-xs text-muted-foreground">Telegram</div>
                      <div className="text-xs sm:text-sm font-mono group-hover:text-primary transition-colors">
                        @Hippo_lilka
                      </div>
                    </div>
                  </a>

                  <div className="p-3 sm:p-4 backdrop-blur-xl bg-muted/30 rounded-xl border border-border flex items-center gap-2 sm:gap-3">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    <div>
                      <div className="text-xs sm:text-xs text-muted-foreground">Локация</div>
                      <div className="text-xs sm:text-sm font-mono">Санкт-Петербург</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
