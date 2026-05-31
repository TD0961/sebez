"use client";

import { motion } from "framer-motion";

const services = [
  { id: "01", title: "AI Solutions", desc: "Integrate AI into your business with intelligent assistants, workflow automation, content generation, and customer support systems designed to improve efficiency and reduce operational costs.", icon: "✦" },
  { id: "02", title: "E-Commerce Development", desc: "Build modern online stores with secure payments, inventory management, order processing, customer accounts, and seamless shopping experiences across all devices.", icon: "⬡" },
  { id: "03", title: "Web & Mobile Applications", desc: "Develop scalable web and mobile applications tailored to your business processes, customer needs, and future growth.", icon: "◎" },
  { id: "04", title: "Custom Software Development", desc: "Transform manual operations into digital systems with custom-built software designed specifically for your organization.", icon: "⟳" },
];

const vp = { once: false, margin: "-60px" } as const;

export function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 md:px-12 w-full relative z-10"
      style={{ background: "var(--bg)", color: "var(--fg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-32"
        >
          <h2 className="text-4xl md:text-7xl font-display font-medium">
            What we <span className="italic" style={{ color: "var(--accent)" }}>do</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, rotateY: i % 2 === 0 ? -8 : 8 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={vp}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="pt-6 md:pt-8 pb-10 md:pb-12 group"
              style={{ borderTop: "1px solid var(--border-mid)" }}
            >
              <div className="flex items-start gap-4">
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={vp}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.5, type: "spring", stiffness: 200 }}
                  className="text-2xl mt-1 leading-none flex-shrink-0"
                  style={{ color: "var(--accent)" }}
                >
                  {service.icon}
                </motion.span>
                <div>
                  <span className="text-xs md:text-sm font-mono mb-3 md:mb-4 block" style={{ color: "var(--fg-subtle)" }}>
                    {service.id}
                  </span>
                  <h3
                    className="text-2xl md:text-3xl font-display mb-3 md:mb-4 transition-colors duration-300"
                    style={{ color: "var(--fg)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg)")}
                  >
                    {service.title}
                  </h3>
                  <p className="font-light text-base md:text-xl leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    {service.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
