import * as Dialog from "@radix-ui/react-dialog";
import { X, Gamepad2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { DinoGame } from "./DinoGame";

interface DinoGameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DinoGameModal({ isOpen, onClose }: DinoGameModalProps) {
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
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl p-6 backdrop-blur-xl bg-[#1a1a1a] rounded-2xl border border-[#00add8]/30 shadow-[0_0_50px_rgba(0,173,216,0.2)] z-50"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#00add8]/20 rounded-lg">
                      <Gamepad2 className="w-5 h-5 text-[#00add8]" />
                    </div>
                    <Dialog.Title className="text-xl font-bold bg-gradient-to-r from-[#00add8] to-[#326ce5] bg-clip-text text-transparent">
                      Зачилься 🎮
                    </Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button className="p-2 hover:bg-[#374151] rounded-lg transition-colors">
                      <X className="w-5 h-5 text-[#e5e7eb]" />
                    </button>
                  </Dialog.Close>
                </div>

                <p className="text-[#6b7280] text-sm mb-4 text-center font-mono">
                  Помоги Docker-контейнеру выжить! Нажимай ПРОБЕЛ или кликай для прыжка
                </p>

                <DinoGame />

                <div className="mt-4 flex justify-center gap-4 text-xs text-[#6b7280] font-mono">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#ef4444] rounded"></span> 500 Error
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#f59e0b] rounded"></span> Broken YAML
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#6b7280] rounded"></span> Dead Server
                  </span>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
