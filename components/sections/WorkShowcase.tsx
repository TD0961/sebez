"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Modern Fashion E-Commerce Platform",
    category: "E-Commerce",
    year: "2025",
    desc: "A complete online shopping platform featuring product management, payment integration, inventory tracking, and customer account management.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Restaurant Ordering & Delivery System",
    category: "Mobile App",
    year: "2025",
    desc: "A mobile-first ordering solution enabling customers to browse menus, place orders, track deliveries, and make secure online payments.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "AI Customer Support Assistant",
    category: "AI Solution",
    year: "2024",
    desc: "An AI-powered virtual assistant that automates customer inquiries, improves response times, and provides 24/7 support.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Business Operations Management System",
    category: "Custom Software",
    year: "2024",
    desc: "A centralized platform for managing customers, employees, reports, inventory, and operational workflows.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2000&auto=format&fit=crop",
  },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0, scale: 0.95 }),
  center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0, scale: 0.95, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } }),
};

/* ─── Mobile Slider ─── */
function MobileShowcase() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    setDir(next > active ? 1 : -1);
    setActive(next);
  };

  const project = projects[active];

  return (
    <section
      id="work"
      className="w-full overflow-hidden md:hidden"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      {/* Header */}
      <div className="px-6 pt-14 pb-6 flex justify-between items-end">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-40px" }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-display font-medium"
          style={{ color: "var(--fg)" }}
        >
          Selected <span className="italic" style={{ color: "var(--accent)" }}>Work</span>
        </motion.h2>
        <span className="font-mono text-sm" style={{ color: "var(--fg-subtle)" }}>
          {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Image */}
      <div className="relative w-full overflow-hidden" style={{ height: "60vw", minHeight: "260px" }}>
        <AnimatePresence custom={dir} mode="popLayout">
          <motion.div
            key={project.id}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-cover grayscale-[20%]" />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, var(--bg), color-mix(in srgb, var(--bg) 20%, transparent), transparent)" }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Arrow buttons */}
        <button
          onClick={() => go((active - 1 + projects.length) % projects.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)", color: "var(--fg)" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--fg)"; (e.currentTarget as HTMLElement).style.color = "var(--bg)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--bg-card)"; (e.currentTarget as HTMLElement).style.color = "var(--fg)"; }}
        >
          <svg width="14" height="14" viewBox="0 0 15 15" fill="none"><path d="M6.854 3.146a.5.5 0 0 1 0 .708L3.707 7H12.5a.5.5 0 0 1 0 1H3.707l3.147 3.146a.5.5 0 0 1-.708.708l-4-4a.5.5 0 0 1 0-.708l4-4a.5.5 0 0 1 .708 0z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" /></svg>
        </button>
        <button
          onClick={() => go((active + 1) % projects.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)", color: "var(--fg)" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--fg)"; (e.currentTarget as HTMLElement).style.color = "var(--bg)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--bg-card)"; (e.currentTarget as HTMLElement).style.color = "var(--fg)"; }}
        >
          <svg width="14" height="14" viewBox="0 0 15 15" fill="none"><path d="M8.146 3.146a.5.5 0 0 1 .708 0l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L11.293 8H2.5a.5.5 0 0 1 0-1h8.793L8.146 3.854a.5.5 0 0 1 0-.708z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" /></svg>
        </button>
      </div>

      {/* Info + dots */}
      <div className="px-6 py-8 flex flex-col gap-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-1"
          >
            <p className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
              {project.category} · {project.year}
            </p>
            <h3 className="text-3xl font-display font-medium" style={{ color: "var(--fg)" }}>{project.title}</h3>
            <p className="font-light text-sm leading-relaxed mt-1" style={{ color: "var(--fg-secondary)" }}>{project.desc}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <div className="flex gap-2 items-center">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="rounded-full transition-all duration-400"
                style={{
                  width: i === active ? "2rem" : "0.5rem",
                  height: "0.5rem",
                  background: i === active ? "var(--fg)" : "color-mix(in srgb, var(--fg) 20%, transparent)",
                }}
              />
            ))}
          </div>
          <a
            href="mailto:hello@sebez.tech?subject=Project%20Inquiry"
            className="text-xs font-mono uppercase tracking-widest transition-colors pb-0.5"
            style={{ color: "color-mix(in srgb, var(--fg) 50%, transparent)", borderBottom: "1px solid var(--border-mid)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--fg) 50%, transparent)")}
          >
            Discuss a Project →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Desktop GSAP Horizontal Scroll ─── */
function DesktopShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !scrollRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".work-item-desktop");

      const tl = gsap.to(items, {
        xPercent: -100 * (items.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (items.length - 1),
          end: () => `+=${scrollRef.current?.offsetWidth ?? 0}`,
        },
      });

      items.forEach((item) => {
        const img = item.querySelector<HTMLElement>(".parallax-img");
        if (img) {
          gsap.to(img, {
            x: "20%",
            ease: "none",
            scrollTrigger: {
              trigger: item,
              containerAnimation: tl,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="h-screen w-full hidden md:flex items-center overflow-hidden"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      <div ref={scrollRef} className="flex h-[75vh] items-center px-[10vw] w-full">
        {projects.map((project, i) => (
          <div
            key={project.id}
            className="work-item-desktop relative flex-shrink-0 w-[55vw] h-full mr-[8vw] flex flex-col justify-center group"
          >
            <div className="overflow-hidden relative w-full h-[82%] rounded-[2rem]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="parallax-img object-cover scale-[1.15] transition-all duration-700 ease-out group-hover:scale-[1.05] filter grayscale group-hover:grayscale-0"
                sizes="55vw"
              />
              <div
                className="absolute inset-0 group-hover:opacity-0 transition-opacity duration-500"
                style={{ background: "color-mix(in srgb, var(--bg) 40%, transparent)" }}
              />
            </div>

            <div className="mt-8 flex justify-between items-end px-2">
              <div>
                <p className="text-sm font-mono uppercase tracking-wider mb-2" style={{ color: "var(--fg-secondary)" }}>
                  {String(i + 1).padStart(2, "0")} / {project.category}
                </p>
                <h3
                  className="text-4xl xl:text-6xl font-display font-medium transition-all duration-300"
                  style={{ color: "var(--fg)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "transparent";
                    (e.currentTarget as HTMLElement).style.webkitTextStroke = `1px var(--fg)`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--fg)";
                    (e.currentTarget as HTMLElement).style.webkitTextStroke = "1px transparent";
                  }}
                >
                  {project.title}
                </h3>
              </div>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-500 ease-out flex-shrink-0"
                style={{ border: "1px solid var(--border-strong)", color: "var(--fg)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--fg)"; (e.currentTarget as HTMLElement).style.color = "var(--bg)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--fg)"; }}
              >
                <svg width="20" height="20" viewBox="0 0 15 15" fill="none">
                  <path d="M8.146 3.146a.5.5 0 0 1 .708 0l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L11.293 8H2.5a.5.5 0 0 1 0-1h8.793L8.146 3.854a.5.5 0 0 1 0-.708z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WorkShowcase() {
  return (
    <>
      <MobileShowcase />
      <DesktopShowcase />
    </>
  );
}
