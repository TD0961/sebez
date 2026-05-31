"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Tech nodes orbiting the center
const NODES = [
  { label: "React",     icon: "⚛",  angle: 0,   size: 44, dur: 20 },
  { label: "AI / ML",  icon: "◈",  angle: 60,  size: 40, dur: 24 },
  { label: "Node.js",  icon: "⬡",  angle: 120, size: 42, dur: 18 },
  { label: "Database", icon: "◉",  angle: 180, size: 40, dur: 22 },
  { label: "API",      icon: "⟳",  angle: 240, size: 38, dur: 26 },
  { label: "Cloud",    icon: "☁",  angle: 300, size: 42, dur: 20 },
];

// Deterministic floating particles
const PARTICLES = [
  { x: 8,  y: 15, dur: 4.2, delay: 0   },
  { x: 82, y: 10, dur: 5.8, delay: 0.6 },
  { x: 91, y: 60, dur: 3.9, delay: 1.1 },
  { x: 18, y: 75, dur: 6.1, delay: 0.3 },
  { x: 50, y: 85, dur: 4.7, delay: 1.8 },
  { x: 95, y: 35, dur: 5.2, delay: 0.9 },
  { x: 5,  y: 50, dur: 3.6, delay: 2.1 },
  { x: 70, y: 90, dur: 4.4, delay: 0.4 },
  { x: 35, y: 5,  dur: 6.3, delay: 1.5 },
  { x: 60, y: 45, dur: 5.0, delay: 0.7 },
];

const ORBIT_RADIUS = 42; // % of container

function OrbitSystem() {
  return (
    <div
      className="absolute hidden lg:block"
      style={{
        right: "8%", top: "50%",
        transform: "translateY(-50%)",
        width: "clamp(200px, 18vw, 260px)",
        height: "clamp(200px, 18vw, 260px)",
      }}
    >
      {/* Static orbit ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: "1px dashed color-mix(in srgb, var(--accent) 25%, transparent)",
          boxShadow: "0 0 20px color-mix(in srgb, var(--accent) 5%, transparent)",
        }}
      />

      {/* Each node: rotate arm → translate to radius → counter-rotate icon */}
      {NODES.map((node, i) => (
        <motion.div
          key={node.label}
          className="absolute inset-0"
          style={{ transformOrigin: "center center" }}
          animate={{ rotate: [node.angle, node.angle + 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: `${ORBIT_RADIUS}%`,
              height: 0,
              transformOrigin: "0% 0%",
              transform: "translateY(-50%)",
            }}
          >
            <motion.div
              className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
              animate={{ rotate: [-(node.angle), -(node.angle + 360)] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <motion.div
                className="rounded-xl flex items-center justify-center text-base font-bold"
                style={{
                  width: node.size, height: node.size,
                  background: "color-mix(in srgb, var(--bg) 90%, var(--accent))",
                  border: "1px solid color-mix(in srgb, var(--accent) 40%, transparent)",
                  boxShadow: "0 4px 20px color-mix(in srgb, var(--bg) 40%, transparent), 0 0 12px color-mix(in srgb, var(--accent) 20%, transparent)",
                  color: "var(--accent)",
                  backdropFilter: "blur(8px)",
                  flexShrink: 0,
                }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: node.dur / 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              >
                {node.icon}
              </motion.div>
              <span className="text-[8px] font-mono whitespace-nowrap" style={{ color: "color-mix(in srgb, var(--fg) 40%, transparent)" }}>
                {node.label}
              </span>
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Center pulse */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 36, height: 36,
          background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 60%, transparent) 0%, color-mix(in srgb, var(--accent) 30%, transparent) 60%, transparent 100%)",
          boxShadow: "0 0 20px color-mix(in srgb, var(--accent) 40%, transparent)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* ─── Main Hero ─── */
export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const sceneY   = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const sceneO   = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const gridY    = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const gridS    = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentO = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* ── Layer 1: Perspective grid ── */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ y: gridY, scale: gridS }}
      >
        <div
          className="absolute inset-[-20%] w-[140%] h-[140%]"
          style={{
            backgroundImage: `
              linear-gradient(color-mix(in srgb, var(--accent) 10%, transparent) 1px, transparent 1px),
              linear-gradient(90deg, color-mix(in srgb, var(--accent) 10%, transparent) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
            maskImage: "radial-gradient(ellipse 85% 65% at 50% 50%, black 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 65% at 50% 50%, black 20%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* ── Layer 2: Ambient glow orbs ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: "55vw", height: "55vw", top: "5%", left: "15%",
            background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 30%, transparent) 0%, transparent 65%)",
            filter: "blur(50px)",
          }}
          animate={{ x: [0, 30, -15, 0], y: [0, -25, 15, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: "35vw", height: "35vw", top: "45%", right: "0%",
            background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 65%)",
            filter: "blur(40px)",
          }}
          animate={{ x: [0, -40, 15, 0], y: [0, 30, -15, 0], scale: [1, 0.92, 1.08, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: "25vw", height: "25vw", bottom: "8%", left: "8%",
            background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 65%)",
            filter: "blur(30px)",
          }}
          animate={{ x: [0, 20, -8, 0], y: [0, -15, 20, 0], scale: [1, 1.12, 0.92, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 8 }}
        />
      </div>

      {/* ── Layer 3: 3D glossy shapes ── */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.div style={{ y: sceneY, opacity: sceneO }} className="relative w-full h-full flex items-center justify-center">
          <motion.div
            className="absolute w-[260px] h-[260px] md:w-[520px] md:h-[520px] rounded-[40%]"
            animate={{ rotate: [45, 55, 45], scale: [1, 1.04, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background: "linear-gradient(135deg, color-mix(in srgb, var(--fg) 20%, transparent) 0%, color-mix(in srgb, var(--accent) 65%, transparent) 50%, color-mix(in srgb, var(--bg) 85%, transparent) 100%)",
              boxShadow: "inset 20px 20px 40px color-mix(in srgb, var(--fg) 8%, transparent), inset -20px -20px 40px color-mix(in srgb, var(--bg) 50%, transparent), 0 30px 80px color-mix(in srgb, var(--bg) 40%, transparent)",
              backdropFilter: "blur(20px)",
              opacity: 0.6,
            }}
          />
          <motion.div
            className="absolute w-[160px] h-[160px] md:w-[320px] md:h-[320px] rounded-full"
            animate={{ x: [0, 20, -10, 0], y: [0, -15, 10, 0], scale: [1, 1.06, 0.97, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            style={{
              left: "58%", top: "18%",
              background: "radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--fg) 18%, transparent) 0%, color-mix(in srgb, var(--accent) 60%, var(--bg)) 60%, var(--bg) 100%)",
              boxShadow: "inset 10px 10px 20px color-mix(in srgb, var(--fg) 5%, transparent), inset -10px -10px 20px color-mix(in srgb, var(--bg) 50%, transparent)",
              mixBlendMode: "screen",
              opacity: 0.5,
            }}
          />
          <motion.div
            className="absolute w-[80px] h-[80px] md:w-[160px] md:h-[160px] rounded-[30%]"
            animate={{ rotate: [-20, -35, -20], x: [0, -15, 5, 0], y: [0, 20, -10, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            style={{
              left: "10%", bottom: "20%",
              background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 45%, transparent) 0%, color-mix(in srgb, var(--bg) 75%, transparent) 100%)",
              boxShadow: "inset 5px 5px 15px color-mix(in srgb, var(--fg) 6%, transparent), 0 10px 30px color-mix(in srgb, var(--bg) 40%, transparent)",
              backdropFilter: "blur(10px)",
              opacity: 0.5,
            }}
          />
        </motion.div>
      </div>

      {/* ── Layer 4: Orbit + particles ── */}
      <motion.div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ y: sceneY, opacity: sceneO }}
      >
        <OrbitSystem />

        {PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`, top: `${p.y}%`,
              width: "4px", height: "4px",
              background: "color-mix(in srgb, var(--accent) 70%, transparent)",
              boxShadow: "0 0 8px color-mix(in srgb, var(--accent) 50%, transparent)",
            }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          />
        ))}

        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, color-mix(in srgb, var(--bg) 70%, transparent) 100%)" }}
        />
      </motion.div>

      {/* ── Layer 5: Text content ── */}
      <motion.div
        className="relative z-10 text-center flex flex-col items-center px-4 w-full"
        style={{ y: contentY, opacity: contentO }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center w-full"
        >
          <h1
            className="font-display text-[22vw] md:text-[14vw] font-bold leading-none tracking-tighter drop-shadow-2xl"
            style={{ color: "var(--fg)" }}
          >
            SEBEZ
          </h1>
          <h2 className="text-stroke font-display text-[6vw] md:text-[4vw] font-bold leading-none tracking-tight uppercase mt-2">
            TECHNOLOGIES
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-6 md:mt-8 font-mono text-sm md:text-base uppercase tracking-widest font-semibold"
          style={{ color: "var(--accent)" }}
        >
          AI-Powered Commerce &amp; Software Solutions
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 md:mt-6 text-sm md:text-xl font-light max-w-3xl mx-auto leading-relaxed"
          style={{ color: "var(--fg-body)" }}
        >
          We build e-commerce platforms, mobile applications, AI-powered systems, and custom software that help businesses grow, automate operations, and deliver exceptional customer experiences.
        </motion.p>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="text-[10px] md:text-xs uppercase tracking-widest font-mono" style={{ color: "var(--fg-subtle)" }}>
          Scroll
        </span>
        <div className="w-[1px] h-8 md:h-12 overflow-hidden relative" style={{ background: "var(--border-mid)" }}>
          <motion.div
            className="w-full h-1/2 absolute top-0"
            style={{ background: "var(--fg)" }}
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
