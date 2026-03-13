"use client";

import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle, Zap, Layers, Accessibility } from "lucide-react";

const bestPractices = [
  {
    icon: Zap,
    title: "Use Transforms",
    desc: "Use x, y, scale, rotation instead of left, top, width, height for better performance",
    do: "gsap.to('.box', { x: 100, scale: 1.5 })",
    dont: "gsap.to('.box', { left: 100, width: 150 })",
  },
  {
    icon: CheckCircle,
    title: "Use autoAlpha",
    desc: "Combines opacity with visibility for better performance and semantics",
    do: "gsap.to('.box', { autoAlpha: 0 })",
    dont: "gsap.to('.box', { opacity: 0, visibility: 'hidden' })",
  },
  {
    icon: Layers,
    title: "Register Plugins",
    desc: "Always register plugins before using them",
    do: "gsap.registerPlugin(ScrollTrigger)",
    dont: "Using ScrollTrigger without registration",
  },
  {
    icon: CheckCircle,
    title: "Use gsap.context()",
    desc: "Essential for React/Vue cleanup - prevents memory leaks",
    do: `useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.to('.box', { x: 100 });
  }, container);
  return () => ctx.revert();
}, [])`,
    dont: "Not cleaning up animations on unmount",
  },
  {
    icon: AlertTriangle,
    title: "Remove Markers in Production",
    desc: "Always remove markers: true before deploying",
    do: "markers: false // or remove completely",
    dont: "markers: true // left in production",
  },
  {
    icon: Zap,
    title: "Use overwrite: 'auto'",
    desc: "Prevents conflicting tweens on the same properties",
    do: "gsap.to('.box', { x: 100, overwrite: 'auto' })",
    dont: "Multiple tweens fighting over same property",
  },
  {
    icon: Layers,
    title: "Batch with Stagger",
    desc: "Use stagger instead of loops for multiple elements",
    do: "gsap.to('.items', { x: 100, stagger: 0.1 })",
    dont: "Looping through elements individually",
  },
  {
    icon: Zap,
    title: "Use will-change",
    desc: "Add will-change: transform to heavily animated elements",
    do: ".animated { will-change: transform; }",
    dont: "Overusing will-change on everything",
  },
  {
    icon: Accessibility,
    title: "Respect Reduced Motion",
    desc: "Honor prefers-reduced-motion for accessibility",
    do: `gsap.matchMedia({
  "(prefers-reduced-motion: no-preference)": () => {
    gsap.to(".box", { x: 100 });
  }
});`,
    dont: "Ignoring user's motion preferences",
  },
  {
    icon: AlertTriangle,
    title: "Use invalidateOnRefresh",
    desc: "For responsive ScrollTrigger animations",
    do: "scrollTrigger: { trigger: '.box', invalidateOnRefresh: true }",
    dont: "Fixed positions breaking on resize",
  },
];

export default function BestPracticesSection() {
  return (
    <section id="best-practices" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <CheckCircle className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Best Practices</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Follow these guidelines for optimal performance and maintainability
          </p>
        </motion.div>

        <div className="space-y-6">
          {bestPractices.map((bp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-3">
                  <bp.icon className="w-6 h-6 text-neon-green" />
                  <div>
                    <h3 className="font-bold">{bp.title}</h3>
                    <p className="text-white/50 text-sm">{bp.desc}</p>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4 p-4">
                <div className="bg-dark-950 rounded-lg p-3">
                  <span className="text-neon-green text-xs font-bold block mb-1">✅ DO</span>
                  <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap">{bp.do}</pre>
                </div>
                <div className="bg-dark-950 rounded-lg p-3">
                  <span className="text-neon-pink text-xs font-bold block mb-1">❌ DON'T</span>
                  <pre className="text-xs font-mono text-neon-pink whitespace-pre-wrap">{bp.dont}</pre>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
