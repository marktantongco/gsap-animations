"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const easing = [
  { name: "none", desc: "Linear, no easing" },
  { name: "power1.out", desc: "Subtle ease out" },
  { name: "power2.out", desc: "Smooth ease out (DEFAULT)" },
  { name: "power3.inOut", desc: "Strong ease in and out" },
  { name: "back.out(1.7)", desc: "Overshoot (configurable)" },
  { name: "elastic.out(1, 0.3)", desc: "Elastic (amplitude, period)" },
  { name: "bounce.out", desc: "Ball bounce" },
  { name: "steps(12)", desc: "12 discrete steps" },
  { name: "circ.out", desc: "Circular motion" },
  { name: "expo.out", desc: "Exponential acceleration" },
  { name: "sine.out", desc: "Sinusoidal, very smooth" },
  { name: "rough({ strength: 1 })", desc: "Rough/shaky effect" },
];

export default function EasingSection() {
  return (
    <section id="easing" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Zap className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Easing Functions</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Control the timing and feel of your animations
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {easing.map((ease, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-white/10 p-4 hover:border-neon-cyan/50 transition-colors"
            >
              <code className="text-neon-purple text-lg block mb-2">{ease.name}</code>
              <p className="text-white/50 text-sm">{ease.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-2xl border border-white/10 p-6"
        >
          <h3 className="text-xl font-bold mb-4">Direction Suffixes</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-dark-950 rounded-lg p-4">
              <code className="text-neon-cyan">.in</code>
              <p className="text-white/50 text-sm mt-2">Start slow, end fast</p>
            </div>
            <div className="bg-dark-950 rounded-lg p-4">
              <code className="text-neon-cyan">.out</code>
              <p className="text-white/50 text-sm mt-2">Start fast, end slow (most natural)</p>
            </div>
            <div className="bg-dark-950 rounded-lg p-4">
              <code className="text-neon-cyan">.inOut</code>
              <p className="text-white/50 text-sm mt-2">Slow at both ends</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
