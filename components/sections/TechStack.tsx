"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/ui/ThemeProvider";

const technologies = [
  "Next.js", "React", "TypeScript", "Tailwind CSS",
  "Node.js", "PostgreSQL", "Docker", "OpenAI",
  "Python", "GraphQL", "REST APIs", "Cloud Infrastructure",
];

const vp = { once: false, margin: "-80px" } as const;

export function TechStack() {
  const { theme } = useTheme();
  const strokeOpacity = theme === "dark" ? "0.15" : "0.25";

  return (
    <section
      id="expertise"
      className="py-24 md:py-32 w-full overflow-hidden flex flex-col items-center"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center mb-16 md:mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-7xl font-display font-medium mb-6"
          style={{ color: "var(--fg)" }}
        >
          Technologies We <span className="italic" style={{ color: "var(--accent)" }}>Trust</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="max-w-2xl mx-auto text-lg md:text-xl font-light"
          style={{ color: "var(--fg-secondary)" }}
        >
          We leverage cutting-edge technologies to build robust and scalable platforms.
        </motion.p>
      </div>

      {/* Top row: left to right */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative flex overflow-x-hidden w-full mb-4"
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 22, repeat: Infinity }}
          className="flex whitespace-nowrap gap-8 md:gap-16 px-4 md:px-8 items-center"
        >
          {[...technologies, ...technologies].map((tech, i) => (
            <div
              key={i}
              className="text-3xl md:text-5xl font-display font-bold text-transparent py-3 select-none"
              style={{ WebkitTextStroke: `1px color-mix(in srgb, var(--fg) ${strokeOpacity === "0.15" ? "15%" : "25%"}, transparent)` }}
            >
              {tech}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom row: right to left */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative flex overflow-x-hidden w-full"
      >
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ ease: "linear", duration: 18, repeat: Infinity }}
          className="flex whitespace-nowrap gap-8 md:gap-16 px-4 md:px-8 items-center"
        >
          {[...technologies.slice().reverse(), ...technologies.slice().reverse()].map((tech, i) => (
            <div
              key={i}
              className="text-2xl md:text-4xl font-display font-bold py-3 select-none transition-colors duration-300"
              style={{ color: "color-mix(in srgb, var(--accent) 20%, transparent)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--accent) 60%, transparent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--accent) 20%, transparent)")}
            >
              {tech}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
