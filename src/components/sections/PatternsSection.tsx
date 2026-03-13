"use client";

import { motion } from "framer-motion";
import { Infinity, MousePointer2, CreditCard, Timer } from "lucide-react";

const patterns = [
  {
    name: "Page Load Sequence",
    icon: Infinity,
    code: `const tl = gsap.timeline();

tl.from(".logo", { opacity: 0, y: -50, duration: 0.5 })
  .from(".nav-item", { opacity: 0, y: -20, stagger: 0.1 }, "-=0.2")
  .from(".hero-title", { opacity: 0, x: -100, duration: 0.8 }, "-=0.3")
  .from(".hero-text", { opacity: 0, duration: 0.5 }, "-=0.4")
  .from(".cta-button", { opacity: 0, scale: 0.5, ease: "back.out" }, "-=0.2");`,
  },
  {
    name: "Infinite Marquee",
    icon: Infinity,
    code: `const marquee = document.querySelector(".marquee");
const content = marquee.querySelector(".content");
const contentWidth = content.offsetWidth;

gsap.to(content, {
  x: -contentWidth,
  duration: 20,
  ease: "none",
  repeat: -1,
  modifiers: {
    x: gsap.utils.unitize(x => parseFloat(x) % contentWidth)
  }
});`,
  },
  {
    name: "Magnetic Button",
    icon: MousePointer2,
    code: `const button = document.querySelector(".magnetic");
const bounds = button.getBoundingClientRect();

button.addEventListener("mousemove", (e) => {
  const x = e.clientX - bounds.left - bounds.width / 2;
  const y = e.clientY - bounds.top - bounds.height / 2;
  
  gsap.to(button, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
});

button.addEventListener("mouseleave", () => {
  gsap.to(button, { x: 0, y: 0, duration: 0.3 });
});`,
  },
  {
    name: "Card Flip",
    icon: CreditCard,
    code: `const card = document.querySelector(".card");
const tl = gsap.timeline({ paused: true });

tl.to(".card-front", { rotationY: 180, duration: 0.6 })
  .to(".card-back", { rotationY: 0, duration: 0.6 }, 0);

card.addEventListener("click", () => {
  tl.reversed() ? tl.play() : tl.reverse();
});`,
  },
  {
    name: "Counter Animation",
    icon: Timer,
    code: `const counter = { value: 0 };
const target = document.querySelector(".counter");

gsap.to(counter, {
  value: 1000,
  duration: 2,
  ease: "power1.out",
  onUpdate: () => {
    target.textContent = Math.round(counter.value);
  }
});`,
  },
  {
    name: "Scroll Reveal",
    icon: Infinity,
    code: `gsap.from(".reveal", {
  clipPath: "inset(0 100% 0 0)",
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".reveal",
    start: "top 80%"
  }
});`,
  },
];

export default function PatternsSection() {
  return (
    <section id="patterns" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Infinity className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Common Patterns</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Ready-to-use animation patterns for production
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {patterns.map((pattern, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10 flex items-center gap-3">
                <pattern.icon className="w-5 h-5 text-neon-purple" />
                <h3 className="font-bold">{pattern.name}</h3>
              </div>
              <div className="bg-dark-950 p-4 overflow-x-auto">
                <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap">{pattern.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
