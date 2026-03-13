"use client";

import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

const scrollTriggerFeatures = [
  {
    title: "Basic ScrollTrigger",
    code: `gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".box",
    start: "top 80%",
    end: "bottom 20%",
    scrub: true
  }
});`,
  },
  {
    title: "Start/End Values",
    code: `start: "top top"         // Top of trigger at top of viewport
start: "top center"      // Top at center
start: "top 80%"          // Top at 80% down viewport
start: "center center"    // Centers aligned
end: "+=500"             // 500px after start
end: "+=100%"            // 100% of trigger height`,
  },
  {
    title: "Pin Element",
    code: `gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".container",
    start: "top top",
    end: "+=1000",
    pin: true,
    scrub: 1,
    anticipatePin: 1
  }
});`,
  },
  {
    title: "Horizontal Scroll",
    code: `const sections = gsap.utils.toArray(".panel");

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".container",
    pin: true,
    scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => "+=" + container.offsetWidth
  }
});`,
  },
];

export default function ScrollTriggerSection() {
  return (
    <section id="scrolltrigger" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <MousePointer2 className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">ScrollTrigger Plugin</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Trigger animations based on scroll position
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {scrollTriggerFeatures.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-bold text-neon-pink">{feature.title}</h3>
              </div>
              <div className="bg-dark-950 p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-neon-green whitespace-pre-wrap">{feature.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-2xl border border-white/10 p-6"
        >
          <h3 className="text-xl font-bold mb-4">toggleActions</h3>
          <p className="text-white/60 mb-4">Format: <code className="text-neon-cyan">"onEnter onLeave onEnterBack onLeaveBack"</code></p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["play", "pause", "resume", "reset", "restart", "complete", "reverse", "none"].map((action, i) => (
              <div key={i} className="bg-dark-950 rounded-lg p-3 text-center">
                <code className="text-neon-purple">{action}</code>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
