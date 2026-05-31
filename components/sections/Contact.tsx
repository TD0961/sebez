"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const socials = [
  { name: "LinkedIn",         href: "https://linkedin.com/company/sebez-technologies" },
  { name: "Twitter",          href: "https://twitter.com/sebeztechnologies" },
  { name: "Instagram",        href: "https://instagram.com/sebeztechnologies" },
  { name: "hello@sebez.tech", href: "mailto:hello@sebez.tech" },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef  = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  /* ── Scroll-driven parallax ── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowY    = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const headingY = useTransform(scrollYProgress, [0, 0.5], [80, 0]);
  const headingO = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const btnY     = useTransform(scrollYProgress, [0.1, 0.55], [100, 0]);
  const btnO     = useTransform(scrollYProgress, [0.1, 0.45], [0, 1]);
  const subY     = useTransform(scrollYProgress, [0, 0.3], [40, 0]);
  const subO     = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  const headingYSpring = useSpring(headingY, { stiffness: 70, damping: 18 });
  const btnYSpring     = useSpring(btnY,     { stiffness: 70, damping: 18 });

  /* ── Magnetic button ── */
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = buttonRef.current!.getBoundingClientRect();
    setPos({ x: clientX - (left + width / 2), y: clientY - (top + height / 2) });
  };
  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-20 md:py-40 min-h-[90vh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      {/* ── Parallax glow orb ── */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "70vw",
          height: "70vw",
          maxWidth: "700px",
          maxHeight: "700px",
          top: "50%",
          left: "50%",
          x: "-50%",
          y: glowY,
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(21,52,115,0.55) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Subtle grid ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(color-mix(in srgb, var(--accent) 8%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, var(--accent) 8%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
        }}
      />

      {/* ── Main content ── */}
      <div className="text-center z-10 flex flex-col items-center px-4 w-full max-w-5xl mx-auto">

        {/* Sub-label — scroll-driven */}
        <motion.p
          style={{ y: subY, opacity: subO, color: "var(--fg-subtle)" }}
          className="text-xs md:text-sm font-mono uppercase tracking-widest mb-8 max-w-lg"
        >
          Whether you're launching a new product, improving an existing system, or exploring AI opportunities — we're ready to help.
        </motion.p>

        {/* Heading — scroll-driven spring */}
        <motion.h2
          style={{ y: headingYSpring, opacity: headingO, color: "var(--fg)" }}
          className="text-4xl sm:text-5xl md:text-[5.5vw] font-display font-bold mb-16 md:mb-24 leading-[1.05]"
        >
          Ready to Turn Your{" "}
          <br className="hidden md:block" />
          Idea Into{" "}
          <span className="italic font-serif" style={{ color: "var(--fg-subtle)" }}>
            Reality?
          </span>
        </motion.h2>

        {/* Magnetic CTA — scroll-driven spring */}
        <motion.div style={{ y: btnYSpring, opacity: btnO }}>
          <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => (window.location.href = "mailto:hello@sebez.tech?subject=Project%20Inquiry")}
            animate={{ x: pos.x * 0.3, y: pos.y * 0.3 }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className="relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center overflow-hidden group mx-auto"
            style={{
              background: "var(--fg)",
              boxShadow: "0 0 80px color-mix(in srgb, var(--accent) 40%, transparent), 0 0 30px color-mix(in srgb, var(--fg) 10%, transparent)",
            }}
          >
            {/* Default label */}
            <span
              className="relative z-10 text-center leading-tight px-4 font-display text-xl md:text-2xl group-hover:opacity-0 transition-opacity duration-300"
              style={{ color: "var(--bg)" }}
            >
              Start a<br />Project
            </span>
            {/* Hover fill */}
            <div
              className="absolute inset-0 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-out origin-center"
              style={{ background: "var(--accent)" }}
            />
            {/* Hover label */}
            <span className="absolute z-20 text-center leading-tight px-4 font-display text-xl md:text-2xl text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
              Let's Talk →
            </span>
          </motion.button>
        </motion.div>

        {/* Email note */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-xs font-mono tracking-widest"
          style={{ color: "var(--fg-faint)" }}
        >
          hello@sebez.tech · We respond within 24 hours
        </motion.p>
      </div>

      {/* ── Footer ── */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute bottom-6 w-full px-6 md:px-16 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm font-mono gap-4"
        style={{ color: "var(--fg-faint)" }}
      >
        <p className="text-center md:text-left">
          <span className="font-bold" style={{ color: "var(--fg-secondary)" }}>Sebez Technologies</span>
          <br />
          © {new Date().getFullYear()} · All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="tracking-wider transition-colors duration-300"
              style={{ color: "var(--fg-faint)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-faint)")}
            >
              {s.name}
            </a>
          ))}
        </div>
      </motion.footer>
    </section>
  );
}
