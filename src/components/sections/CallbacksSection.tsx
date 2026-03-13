"use client";

import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, CheckCircle } from "lucide-react";

const callbacks = [
  { name: "onStart", desc: "Called when animation starts", example: "onStart: () => console.log('started')" },
  { name: "onUpdate", desc: "Called every frame", example: "onUpdate: () => console.log(progress)" },
  { name: "onComplete", desc: "Called when finished", example: "onComplete: () => cleanup()" },
  { name: "onRepeat", desc: "Called on each repeat", example: "onRepeat: () => count++" },
  { name: "onReverseComplete", desc: "Called when reversed", example: "onReverseComplete: () => reset()" },
  { name: "onInterrupt", desc: "Called when interrupted", example: "onInterrupt: () => saveState()" },
];

const specialValues = [
  { name: "Relative", code: 'x: "+=100"', desc: "Add 100 to current" },
  { name: "Relative", code: 'x: "-=50"', desc: "Subtract 50 from current" },
  { name: "Random", code: 'x: "random(-100, 100)"', desc: "Random between -100 and 100" },
  { name: "Random Step", code: 'x: "random(-100, 100, 5)"', desc: "Random with step of 5" },
  { name: "Random Array", code: 'rotation: "random([0, 90, 180, 270])"', desc: "Random from array" },
  { name: "Percentage", code: 'x: "50%"', desc: "Percentage of parent" },
  { name: "Viewport", code: 'x: "50vw"', desc: "Viewport units" },
];

export default function CallbacksSection() {
  return (
    <section id="callbacks" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Callbacks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Play className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Callbacks</h2>
          <p className="text-white/60">Lifecycle hooks for animation events</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {callbacks.map((cb, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-white/10 p-4"
            >
              <h3 className="font-bold text-neon-green mb-2">{cb.name}</h3>
              <p className="text-white/50 text-sm mb-2">{cb.desc}</p>
              <code className="text-xs text-neon-cyan block bg-dark-950 rounded p-2">{cb.example}</code>
            </motion.div>
          ))}
        </div>

        {/* Special Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <RotateCcw className="w-12 h-12 text-neon-purple mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Special Values</h2>
          <p className="text-white/60">Dynamic values for advanced animations</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {specialValues.map((sv, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-white/10 p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-neon-pink">{sv.name}</h3>
              </div>
              <code className="text-sm text-neon-cyan block bg-dark-950 rounded p-2 mb-2">{sv.code}</code>
              <p className="text-white/50 text-sm">{sv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
