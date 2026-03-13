"use client";

import { motion } from "framer-motion";
import { Box, MousePointer, Route, Type, Grid3X3, Move } from "lucide-react";

const plugins = [
  {
    name: "Draggable",
    icon: MousePointer,
    description: "Make any element draggable with momentum",
    code: `Draggable.create(".box", {
  type: "x,y",
  bounds: "#container",
  inertia: true,
  onDragEnd: function() {
    console.log(this.x, this.y);
  }
});`,
    badge: "Free",
  },
  {
    name: "MotionPath",
    icon: Route,
    description: "Animate along SVG paths",
    code: `gsap.to(".element", {
  duration: 5,
  motionPath: {
    path: "#svgPath",
    align: "#svgPath",
    autoRotate: true,
    start: 0,
    end: 1
  }
});`,
    badge: "Free",
  },
  {
    name: "TextPlugin",
    icon: Type,
    description: "Animate text content dynamically",
    code: `gsap.to(".element", {
  duration: 2,
  text: {
    value: "New text content",
    delimiter: "",
    type: "diff"
  }
});`,
    badge: "Free",
  },
  {
    name: "Flip",
    icon: Box,
    description: "Seamless layout change animations",
    code: `const state = Flip.getState(".boxes");
container.classList.toggle("reorder");
Flip.from(state, {
  duration: 0.5,
  ease: "power1.inOut",
  stagger: 0.1,
  absolute: true
});`,
    badge: "Club",
  },
  {
    name: "ScrollSmoother",
    icon: Move,
    description: "Smooth scrolling experience",
    code: `ScrollSmoother.create({
  smooth: 1,
  effects: true,
  smoothTouch: 0.1
});

// Parallax
<div data-speed="0.5">Half speed</div>
<div data-speed="2">Double speed</div>`,
    badge: "Club",
  },
  {
    name: "SplitText",
    icon: Grid3X3,
    description: "Split text into chars/words/lines",
    code: `const split = SplitText.create(".text", {
  type: "chars, words, lines"
});

gsap.from(split.chars, {
  opacity: 0,
  y: 50,
  stagger: 0.02
});`,
    badge: "Club",
  },
];

export default function PluginsSection() {
  return (
    <section id="plugins" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Plugins</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Extended functionality for advanced animations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plugins.map((plugin, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <plugin.icon className="w-6 h-6 text-neon-cyan" />
                  <div>
                    <h3 className="font-bold">{plugin.name}</h3>
                    <p className="text-white/50 text-sm">{plugin.description}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  plugin.badge === "Free" 
                    ? "bg-neon-green/20 text-neon-green" 
                    : "bg-neon-purple/20 text-neon-purple"
                }`}>
                  {plugin.badge}
                </span>
              </div>
              <div className="bg-dark-950 p-4 overflow-x-auto">
                <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap">{plugin.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
