"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useTheme } from "@/components/ui/ThemeProvider";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Expertise", href: "#expertise" },
  { name: "Process", href: "#process" },
  { name: "Clients", href: "#clients" },
  { name: "Contact", href: "#contact" },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      whileTap={{ scale: 0.9 }}
      className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-300"
      style={{
        borderColor: "var(--border-strong)",
        background: "var(--btn-bg)",
        color: "var(--fg)",
        backdropFilter: "blur(12px)",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.2 }}
          className="text-base leading-none"
        >
          {isDark ? "☀" : "☾"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-[100] pointer-events-none">
        {/* Logo */}
        <div className="pointer-events-auto">
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            style={{ transformStyle: "preserve-3d" }}
            className="w-24 md:w-36 h-auto drop-shadow-xl"
          >
            <Image
              src="/sebez.png"
              alt="Sebez Technologies"
              width={140}
              height={40}
              className="object-contain w-full h-full"
              priority
            />
          </motion.div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3 pointer-events-auto z-[101]">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-sm uppercase tracking-widest font-mono transition-colors px-6 py-2 rounded-full outline-none backdrop-blur-md"
            style={{
              color: "var(--fg)",
              background: "var(--btn-bg)",
              border: "1px solid var(--border-strong)",
            }}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Full-screen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] backdrop-blur-2xl flex flex-col items-center justify-center overflow-y-auto"
            style={{ background: "var(--bg-overlay)" }}
          >
            <nav className="flex flex-col items-center gap-6 mt-10 min-h-max pb-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.5 }}
                  className="text-2xl md:text-4xl font-display font-medium transition-colors hover:scale-105 transform py-2"
                  style={{ color: "var(--fg-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-muted)")}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
