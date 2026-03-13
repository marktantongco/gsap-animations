"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";

const timelineFeatures = [
  {
    title: "Basic Timeline",
    code: `const tl = gsap.timeline();

tl.to(".box1", { x: 100, duration: 1 })
  .to(".box2", { y: 100, duration: 0.5 })
  .to(".box3", { rotation: 360, duration: 1 });`,
  },
  {
    title: "Position Parameters",
    code: `tl.to(".a", { x: 100 })          // After previous
  .to(".b", { y: 100 }, "<")       // With previous
  .to(".c", { opacity: 0 }, ">")   // After previous
  .to(".d", { scale: 2 }, "+=0.5") // 0.5s gap
  .addLabel("middle")               // Add label
  .to(".e", { x: 50 }, "middle"); // At label`,
  },
  {
    title: "Timeline Controls",
    code: `const tl = gsap.timeline({ paused: true });

tl.play();              // Start
tl.pause();            // Pause
tl.resume();           // Resume
tl.reverse();          // Backwards
tl.restart();           // From beginning
tl.seek(1.5);          // Jump to 1.5s
tl.progress(0.5);      // Jump to 50%
tl.timeScale(2);       // 2x speed`,
  },
  {
    title: "Nested Timelines",
    code: `function intro() {
  return gsap.timeline()
    .from(".logo", { opacity: 0, y: -50 })
    .from(".tagline", { opacity: 0 });
}

const master = gsap.timeline();
master.add(intro())
  .add(mainContent(), "+=0.5");`,
  },
];

export default function TimelineSection() {
  return (
    <section id="timeline" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Layers className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Timelines</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Choreograph complex multi-step animation sequences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {timelineFeatures.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-bold text-neon-purple">{feature.title}</h3>
              </div>
              <div className="bg-dark-950 p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-neon-green whitespace-pre-wrap">{feature.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
