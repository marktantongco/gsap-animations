"use client";

import { motion } from "framer-motion";
import { Code2, Zap, Layers, MousePointer } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb w-[400px] h-[400px] bg-neon-cyan/10 top-[20%] left-[10%]" />
      <div className="orb w-[300px] h-[300px] bg-neon-purple/10 top-[60%] right-[20%]" />
      
      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-sm font-mono mb-6">
            v3.x Complete Reference
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-black mb-6"
        >
          GSAP <span className="text-neon-cyan">Animations</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-12"
        >
          Complete GSAP animations reference. Core methods, easing functions, timelines, ScrollTrigger, plugins and more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <a href="#methods" className="px-6 py-3 bg-neon-cyan text-dark-900 font-semibold rounded-xl hover:bg-neon-cyan/90 transition-colors">
            Get Started
          </a>
          <a href="#plugins" className="px-6 py-3 glass border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
            View Plugins
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: Code2, label: "Core Methods", value: "6" },
            { icon: Zap, label: "Easing Functions", value: "30+" },
            { icon: Layers, label: "Plugins", value: "10+" },
            { icon: MousePointer, label: "Properties", value: "50+" },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-xl p-4 border border-white/10">
              <stat.icon className="w-6 h-6 text-neon-cyan mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
