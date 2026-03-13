"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

const methods = [
  {
    name: "gsap.to()",
    description: "Animate TO destination values",
    code: `gsap.to(".box", {
  x: 100,
  y: 50,
  rotation: 360,
  scale: 1.5,
  duration: 1,
  ease: "power2.out"
});`,
  },
  {
    name: "gsap.from()",
    description: "Animate FROM starting values",
    code: `gsap.from(".box", {
  opacity: 0,
  y: -50,
  duration: 1
});`,
  },
  {
    name: "gsap.fromTo()",
    description: "Define both start and end",
    code: `gsap.fromTo(".box",
  { opacity: 0, x: -100 },
  { opacity: 1, x: 0, duration: 1 }
);`,
  },
  {
    name: "gsap.set()",
    description: "Instantly set properties (no animation)",
    code: `gsap.set(".box", {
  x: 100,
  opacity: 0.5
});`,
  },
];

export default function CoreMethodsSection() {
  return (
    <section id="methods" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Code2 className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Core Methods</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Four essential methods for creating GSAP animations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {methods.map((method, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-6 border-b border-white/10">
                <h3 className="text-xl font-bold text-neon-cyan mb-2">{method.name}</h3>
                <p className="text-white/60">{method.description}</p>
              </div>
              <div className="bg-dark-950 p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-neon-green">{method.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
