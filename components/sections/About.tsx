"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "20+", label: "Projects delivered across e-commerce, mobile, and AI." },
  { value: "3+", label: "Years building software for ambitious businesses." },
  { value: "100%", label: "Client satisfaction — we don't ship until it's right." },
  { value: "24/7", label: "Support and monitoring after every launch." },
];

const founders = [
  {
    name: "Mayet",
    role: "Co-Founder · Software Engineer · Blockchain Developer",
    badge: "Co-Founder",
    bio: "Driving the technical vision and architecture behind every product Sebez ships. Focused on building systems that are fast, reliable, and built to scale.",
    // Replace with actual photo when ready
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Tensae",
    role: "Co-Founder · Software Engineer · DevOps",
    badge: "Co-Founder",
    bio: "Leading product strategy, business development, and technical direction at Sebez Technologies. Passionate about using software to solve real problems for real businesses.",
    // Replace with actual photo when ready
    image: "/tensae.png",
  },
  {
    name: "Habtamu",
    role: "Co-Founder · Software Engineer · AI Engineer",
    badge: "Co-Founder",
    bio: "Driving the technical vision and architecture behind every product Sebez ships. Focused on building systems that are fast, reliable, and built to scale.",
    // Replace with actual photo when ready
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
  },
];

const revealProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: "-80px" },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
};

function FounderCard({ founder, index }: { founder: typeof founders[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll-driven parallax on the image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  // Scroll-driven dim layer — extra dark when card is off-screen
  const gradientO = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 0, 0, 0.6]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-5"
    >
      {/* Portrait */}
      <div className="founder-card relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-black">

        {/* Parallax image wrapper */}
        <motion.div
          className="absolute inset-0 w-full"
          style={{ y: imgY, height: "120%", top: "-10%" }}
        >
          <Image
            src={founder.image}
            alt={founder.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="founder-img object-cover object-top"
          />
        </motion.div>

        {/* Permanent bottom-to-top dark gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, #000000 0%, rgba(0,0,0,0.80) 30%, rgba(0,0,0,0.40) 60%, rgba(0,0,0,0.10) 85%, transparent 100%)",
          }}
        />

        {/* Scroll-driven dim layer */}
        <motion.div
          className="absolute inset-0 bg-black pointer-events-none"
          style={{ opacity: gradientO }}
        />
      </div>

      {/* Info — slides up slightly on scroll-in */}
      <motion.div
        className="flex flex-col gap-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-display font-medium" style={{ color: "var(--fg)" }}>
            {founder.name}
          </h3>
          <span
            className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{
              color: "var(--accent)",
              border: "1px solid color-mix(in srgb, var(--accent) 30%, transparent)",
            }}
          >
            {founder.badge}
          </span>
        </div>
        <p className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
          {founder.role}
        </p>
        <p className="font-light text-sm leading-relaxed mt-1" style={{ color: "var(--fg-secondary)" }}>
          {founder.bio}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ background: "var(--bg)", color: "var(--fg)", borderTop: "1px solid var(--border)" }}
    >
      {/* ── Part 1: Mission ── */}
      <div className="py-24 md:py-40 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 md:order-1 relative h-[45vh] md:h-[65vh] w-full rounded-2xl overflow-hidden [clip-path:polygon(8%_0%,92%_4%,100%_92%,4%_100%)]"
          >
            <div className="absolute inset-0 z-10 mix-blend-overlay" style={{ background: "color-mix(in srgb, var(--bg) 30%, transparent)" }} />
            <motion.div style={{ y: y1 }} className="absolute inset-[-10%] w-[120%] h-[120%]">
              <Image
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
                alt="Sebez Technologies Studio"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover filter contrast-110"
              />
            </motion.div>
          </motion.div>

          {/* Text */}
          <div className="order-1 md:order-2 flex flex-col gap-8">
            <motion.span {...revealProps} className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
              About Sebez Technologies
            </motion.span>
            <motion.h2
              {...revealProps}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-medium leading-tight"
            >
              Building Technology That{" "}
              <span className="italic" style={{ color: "var(--accent)" }}>
                Solves Real Business Problems.
              </span>
            </motion.h2>
            <motion.p
              {...revealProps}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg font-light leading-relaxed"
              style={{ color: "var(--fg-secondary)" }}
            >
              Sebez Technologies is a software company focused on helping businesses leverage technology, artificial intelligence, and modern digital platforms to grow faster and operate more efficiently.
            </motion.p>
            <motion.p
              {...revealProps}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base font-light leading-relaxed"
              style={{ color: "var(--fg-subtle)" }}
            >
              We combine engineering expertise, thoughtful design, and business understanding to create software solutions that deliver measurable results.
            </motion.p>
            <motion.div {...revealProps} transition={{ duration: 0.8, delay: 0.4 }}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative overflow-hidden group inline-flex px-8 py-4 rounded-full uppercase tracking-widest text-xs font-medium"
                style={{ border: "1px solid var(--border-strong)", color: "var(--fg)" }}
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[var(--bg)]">Work With Us</span>
                <div
                  className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
                  style={{ background: "var(--fg)" }}
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Part 2: Stats ── */}
      <div className="py-16 md:py-24 px-6 md:px-12" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x" style={{ borderColor: "var(--border-mid)" }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col gap-2 md:px-10 first:pl-0 last:pr-0"
            >
              <span className="text-2xl md:text-3xl lg:text-4xl font-display font-bold" style={{ color: "var(--fg)" }}>
                {s.value}
              </span>
              <span className="text-xs md:text-sm font-light leading-relaxed mt-2" style={{ color: "var(--fg-subtle)" }}>
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Part 3: Founders ── */}
      <div className="py-24 md:py-40 px-6 md:px-12" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...revealProps} className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end gap-6">
            <h2 className="text-4xl md:text-6xl font-display font-medium">
              The <span className="italic" style={{ color: "var(--accent)" }}>Minds</span> Behind It
            </h2>
            <p className="font-mono text-sm max-w-xs leading-relaxed md:ml-auto md:text-right" style={{ color: "var(--fg-subtle)" }}>
              Three founders. One mission: make great software accessible to every business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
            {founders.map((founder, i) => (
              <FounderCard key={founder.name} founder={founder} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 flex justify-center"
          >
            <a
              href="mailto:hello@sebez.tech"
              className="inline-flex items-center gap-2 text-sm font-mono transition-colors duration-300 group/link"
              style={{ color: "var(--accent)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}
            >
              <span>Get in touch with the team</span>
              <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" viewBox="0 0 15 15" fill="none">
                <path d="M8.146 3.146a.5.5 0 0 1 .708 0l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L11.293 8H2.5a.5.5 0 0 1 0-1h8.793L8.146 3.854a.5.5 0 0 1 0-.708z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Background scroll text */}
      <motion.div
        style={{ x: y2 }}
        className="absolute top-[30%] left-[-5%] whitespace-nowrap pointer-events-none z-0 hidden md:block"
        aria-hidden
      >
        <p className="text-[20vw] font-display font-bold" style={{ color: "var(--fg)", opacity: 0.025 }}>
          INNOVATION
        </p>
      </motion.div>
    </section>
  );
}
