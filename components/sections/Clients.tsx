"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  { quote: "Sebez transformed our traditional sales process into a modern online platform. The result was improved efficiency and a much better customer experience.", author: "Retail Business", role: "CEO", index: "01" },
  { quote: "Their team understood both the technical and business side of our project. Communication was clear from start to finish.", author: "Technology Startup", role: "Founder", index: "02" },
  { quote: "The software they delivered streamlined our operations and significantly reduced manual work. Highly recommended.", author: "Enterprise Logistics", role: "Operations Director", index: "03" },
];

export function Clients() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="clients"
      className="py-24 md:py-32 px-6 md:px-12 w-full overflow-hidden"
      style={{ background: "var(--bg)", color: "var(--fg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-display font-medium"
          >
            Client <span className="italic" style={{ color: "var(--accent)" }}>Stories</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-mono text-sm max-w-xs leading-relaxed"
            style={{ color: "var(--fg-subtle)" }}
          >
            Words from the people we've built for.
          </motion.p>
        </div>

        {/* Testimonial display */}
        <div className="relative min-h-[280px] md:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <div className="flex flex-col gap-8 md:gap-12">
                <p
                  className="text-2xl md:text-4xl font-display font-light leading-snug max-w-4xl"
                  style={{ color: "color-mix(in srgb, var(--fg) 90%, transparent)" }}
                >
                  "{testimonials[active].quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-strong)",
                      color: "var(--fg)",
                    }}
                  >
                    {testimonials[active].author[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm" style={{ color: "var(--fg)" }}>
                      {testimonials[active].author}
                    </p>
                    <p className="font-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
                      {testimonials[active].role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div
          className="mt-16 md:mt-20 flex items-center justify-between pt-8"
          style={{ borderTop: "1px solid var(--border-mid)" }}
        >
          {/* Dots */}
          <div className="flex gap-3 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="rounded-full transition-all duration-500"
                style={{
                  width: i === active ? "2rem" : "0.5rem",
                  height: "0.5rem",
                  background: i === active ? "var(--fg)" : "color-mix(in srgb, var(--fg) 20%, transparent)",
                }}
              />
            ))}
          </div>

          {/* Counter + Arrows */}
          <div className="flex items-center gap-6">
            <span className="font-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
              {testimonials[active].index} / 0{testimonials.length}
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => setActive((p) => (p - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ border: "1px solid var(--border-strong)", color: "var(--fg)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--fg)";
                  (e.currentTarget as HTMLElement).style.color = "var(--bg)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--fg)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 15 15" fill="none"><path d="M6.854 3.146a.5.5 0 0 1 0 .708L3.707 7H12.5a.5.5 0 0 1 0 1H3.707l3.147 3.146a.5.5 0 0 1-.708.708l-4-4a.5.5 0 0 1 0-.708l4-4a.5.5 0 0 1 .708 0z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/></svg>
              </button>
              <button
                onClick={() => setActive((p) => (p + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ border: "1px solid var(--border-strong)", color: "var(--fg)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--fg)";
                  (e.currentTarget as HTMLElement).style.color = "var(--bg)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--fg)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 15 15" fill="none"><path d="M8.146 3.146a.5.5 0 0 1 .708 0l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L11.293 8H2.5a.5.5 0 0 1 0-1h8.793L8.146 3.854a.5.5 0 0 1 0-.708z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
