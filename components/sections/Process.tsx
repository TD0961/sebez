"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  { title: "Discovery", desc: "Understanding your business goals, users, and challenges.", num: "01" },
  { title: "Planning", desc: "Defining scope, features, architecture, and delivery roadmap.", num: "02" },
  { title: "Design", desc: "Creating intuitive interfaces and user experiences.", num: "03" },
  { title: "Development", desc: "Building secure, scalable, and high-performance software solutions.", num: "04" },
  { title: "Launch & Support", desc: "Deploying, monitoring, and continuously improving your product.", num: "05" },
];

const vp = { once: false, margin: "-60px" } as const;

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-24 md:py-32 px-6 md:px-12 w-full overflow-hidden relative"
      style={{ background: "var(--bg)", color: "var(--fg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-7xl font-display font-medium mb-16 md:mb-20"
        >
          Our <span className="italic" style={{ color: "var(--accent)" }}>Process</span>
        </motion.h2>

        <div className="relative flex gap-8 md:gap-16">
          {/* Animated vertical line – desktop only */}
          <div
            className="hidden md:block relative w-[1px] flex-shrink-0 ml-6 rounded-full"
            style={{ background: "var(--border)" }}
          >
            <motion.div
              style={{ height: lineHeight, background: "var(--accent)" }}
              className="absolute top-0 left-0 w-full origin-top rounded-full"
            />
          </div>

          <div className="flex flex-col w-full">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={vp}
                transition={{ duration: 0.65, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-10 py-8 md:py-12 group relative"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                {/* Mobile dot + number */}
                <div className="flex items-center gap-4 md:hidden">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={vp}
                    transition={{ delay: 0.15 + i * 0.06, type: "spring", stiffness: 300 }}
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: "var(--accent)" }}
                  />
                  <span className="text-sm font-mono" style={{ color: "var(--fg-subtle)" }}>{step.num}</span>
                </div>

                {/* Large number – desktop */}
                <div
                  className="text-5xl md:text-8xl font-display w-24 md:w-36 hidden md:block flex-shrink-0 leading-none transition-colors duration-300"
                  style={{ color: "color-mix(in srgb, var(--fg) 8%, transparent)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--fg) 20%, transparent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--fg) 8%, transparent)")}
                >
                  {step.num}
                </div>

                {/* Content */}
                <div
                  className="flex-1 pl-7 md:pl-0 md:border-none"
                  style={{ borderLeft: "2px solid color-mix(in srgb, var(--accent) 20%, transparent)" }}
                >
                  <h3
                    className="text-xl md:text-4xl font-display mb-2 md:mb-3 transition-colors duration-300"
                    style={{ color: "var(--fg)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg)")}
                  >
                    {step.title}
                  </h3>
                  <p className="font-light text-sm md:text-xl max-w-2xl leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    {step.desc}
                  </p>
                </div>

                {/* Hover arrow – desktop */}
                <div
                  className="hidden md:flex w-12 h-12 rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                  style={{ border: "1px solid var(--border-mid)", color: "var(--fg)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 15 15" fill="none">
                    <path d="M8.146 3.146a.5.5 0 0 1 .708 0l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L11.293 8H2.5a.5.5 0 0 1 0-1h8.793L8.146 3.854a.5.5 0 0 1 0-.708z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
