"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Layers } from "lucide-react";

const comparisons = [
  {
    feature: "Basic Animation",
    gsap: `gsap.to(".box", {
  x: 100,
  opacity: 1,
  duration: 1
});`,
    framer: `<motion.div
  animate={{ x: 100, opacity: 1 }}
  transition={{ duration: 1 }}
/>`,
  },
  {
    feature: "From Animation",
    gsap: `gsap.from(".box", {
  opacity: 0,
  y: -50,
  duration: 1
});`,
    framer: `<motion.div
  initial={{ opacity: 0, y: -50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
/>`,
  },
  {
    feature: "Stagger",
    gsap: `gsap.to(".items", {
  y: 0,
  opacity: 1,
  stagger: 0.1,
  duration: 0.5
});`,
    framer: `<motion.div
  initial="hidden"
  variants={{
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }}
  transition={{ staggerChildren: 0.1 }}
/>`,
  },
  {
    feature: "Timeline",
    gsap: `const tl = gsap.timeline();
tl.to(".a", { x: 100 })
  .to(".b", { y: 50 })
  .to(".c", { rotation: 360 });`,
    framer: `<motion.div
  animate={{
    x: [0, 100, 100, 0],
    y: [0, 0, 50, 0],
    rotate: [0, 0, 360, 360]
  }}
  transition={{ duration: 2 }}
/>`,
  },
  {
    feature: "Scroll Trigger",
    gsap: `gsap.to(".box", {
  x: 100,
  scrollTrigger: {
    trigger: ".box",
    start: "top 80%",
    scrub: true
  }
});`,
    framer: `<motion.div
  initial={{ x: 0 }}
  whileInView={{ x: 100 }}
  viewport={{ once: true, amount: 0.8 }}
/>`,
  },
  {
    feature: "Hover Effects",
    gsap: `gsap.to(".box", {
  scale: 1.1,
  duration: 0.3
}); // requires event listeners`,
    framer: `<motion.div
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
/>`,
  },
  {
    feature: "Layout Animations",
    gsap: `// Flip plugin required
const state = Flip.getState(".items");
container.classList.toggle("expanded");
Flip.from(state);`,
    framer: `<motion.div
  layout
  onLayoutAnimationsComplete={...}
/>`,
  },
  {
    feature: "Keyframes",
    gsap: `gsap.to(".box", {
  x: [0, 100, -50, 0],
  duration: 2
});`,
    framer: `<motion.div
  animate={{
    x: [0, 100, -50, 0]
  }}
  transition={{ duration: 2 }}
/>`,
  },
];

export default function ComparisonSection() {
  return (
    <section id="comparison" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Zap className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">GSAP vs Framer Motion</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Side-by-side comparison of equivalent animations in both libraries
          </p>
        </motion.div>

        <div className="space-y-6">
          {comparisons.map((comp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10 bg-white/5">
                <h3 className="font-bold flex items-center gap-2">
                  <Layers className="w-5 h-5 text-neon-cyan" />
                  {comp.feature}
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-4 border-b md:border-b-0 md:border-r border-white/10 bg-dark-950/50">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-neon-cyan/20 text-neon-cyan text-xs rounded">GSAP</span>
                  </div>
                  <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap overflow-x-auto">
                    {comp.gsap}
                  </pre>
                </div>
                <div className="p-4 bg-dark-950/50">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-neon-purple/20 text-neon-purple text-xs rounded">Framer Motion</span>
                  </div>
                  <pre className="text-xs font-mono text-neon-purple whitespace-pre-wrap overflow-x-auto">
                    {comp.framer}
                  </pre>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-2xl border border-white/10 p-6"
        >
          <h3 className="text-xl font-bold mb-6">When to Use What?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-dark-950 rounded-xl p-4 border border-neon-cyan/20">
              <h4 className="font-bold text-neon-cyan mb-3">Choose GSAP When:</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>• Complex scroll-based animations</li>
                <li>• Advanced timelines with precise control</li>
                <li>• Need ScrollTrigger or Flip plugin</li>
                <li>• Working with vanilla JavaScript</li>
                <li>• Maximum performance needed</li>
                <li>• Animating SVG paths</li>
              </ul>
            </div>
            <div className="bg-dark-950 rounded-xl p-4 border border-neon-purple/20">
              <h4 className="font-bold text-neon-purple mb-3">Choose Framer Motion When:</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>• Building React applications</li>
                <li>• Simple UI interactions</li>
                <li>• Layout animations (AnimatePresence)</li>
                <li>• Gesture handling (drag, pan)</li>
                <li>• Shared element transitions</li>
                <li>• Rapid prototyping</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
