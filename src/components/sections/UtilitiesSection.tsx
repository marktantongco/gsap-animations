"use client";

import { motion } from "framer-motion";
import { Wrench, ArrowRight, Shuffle, Calculator } from "lucide-react";

const utilities = [
  {
    name: "toArray",
    desc: "Convert NodeList/selector to Array",
    code: `const boxes = gsap.utils.toArray(".box");`,
    icon: ArrowRight,
  },
  {
    name: "clamp",
    desc: "Constrain value within range",
    code: `const clamp = gsap.utils.clamp(0, 100);
clamp(150);  // 100`,
    icon: Calculator,
  },
  {
    name: "mapRange",
    desc: "Map value from one range to another",
    code: `const map = gsap.utils.mapRange(0, 100, 0, 1);
map(50);  // 0.5`,
    icon: Calculator,
  },
  {
    name: "wrap",
    desc: "Wrap value around within range",
    code: `const wrap = gsap.utils.wrap(0, 5);
wrap(7);  // 2`,
    icon: ArrowRight,
  },
  {
    name: "random",
    desc: "Generate random values",
    code: `gsap.utils.random(0, 100);        // 0-100
gsap.utils.random([1, 5, 10]);     // From array`,
    icon: Shuffle,
  },
  {
    name: "snap",
    desc: "Snap to nearest value/grid",
    code: `const snap = gsap.utils.snap(10);
snap(23);  // 20`,
    icon: Wrench,
  },
  {
    name: "interpolate",
    desc: "Interpolate between values",
    code: `const interp = gsap.utils.interpolate(0, 100);
interp(0.5);  // 50`,
    icon: ArrowRight,
  },
  {
    name: "distribute",
    desc: "Distribute values across range",
    code: `gsap.to(".box", {
  x: gsap.utils.distribute({
    base: 0,
    amount: 500,
    from: "center"
  })
});`,
    icon: ArrowRight,
  },
  {
    name: "shuffle",
    desc: "Shuffle array in place",
    code: `const arr = [1, 2, 3, 4, 5];
gsap.utils.shuffle(arr);`,
    icon: Shuffle,
  },
  {
    name: "selector",
    desc: "Scoped selector function",
    code: `const select = gsap.utils.selector("#container");
gsap.to(select(".box"), { x: 100 });`,
    icon: Wrench,
  },
  {
    name: "pipe",
    desc: "Chain utility functions",
    code: `const transform = gsap.utils.pipe(
  gsap.utils.clamp(0, 100),
  gsap.utils.snap(5)
);
transform(97);  // 95`,
    icon: Wrench,
  },
];

export default function UtilitiesSection() {
  return (
    <section id="utilities" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Wrench className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Utility Methods</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Helper functions for common animation tasks
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {utilities.map((util, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10">
                <h3 className="font-bold text-neon-purple">{util.name}</h3>
                <p className="text-white/50 text-sm">{util.desc}</p>
              </div>
              <div className="bg-dark-950 p-3">
                <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap">{util.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
