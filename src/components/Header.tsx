import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X, Gamepad2 } from "lucide-react";

interface HeaderProps {
  onContactClick: () => void;
  onGameClick: () => void;
}

export function Header({ onContactClick, onGameClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const menuItems = [
    { label: "Главная", id: "hero" },
    { label: "О себе", id: "about" },
    { label: "Навыки", id: "skills" },
    { label: "Проекты", id: "projects" }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "backdrop-blur-xl bg-background/80 border-b border-border/50 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection("hero")}
            className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:opacity-80 transition-opacity"
          >
            ПШ
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onGameClick}
              className="px-4 py-2 bg-gradient-to-r from-[#00add8]/20 to-[#326ce5]/20 text-[#00add8] border border-[#00add8]/30 rounded-lg hover:border-[#00add8]/60 hover:shadow-[0_0_15px_rgba(0,173,216,0.3)] transition-all duration-300 text-sm font-mono flex items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              Зачилься
            </button>
            <button
              onClick={onContactClick}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all duration-300 text-sm"
            >
              Связаться
            </button>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pt-4 pb-2 space-y-2"
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2 text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-lg transition-all font-mono text-sm"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onGameClick();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full px-4 py-2 bg-gradient-to-r from-[#00add8]/20 to-[#326ce5]/20 text-[#00add8] border border-[#00add8]/30 rounded-lg hover:border-[#00add8]/60 transition-all duration-300 text-sm font-mono flex items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              Зачилься
            </button>
            <button
              onClick={() => {
                onContactClick();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all duration-300 text-sm"
            >
              Связаться
            </button>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
