"use client";

import { motion } from "framer-motion";
import { Download, Package } from "lucide-react";

const cdnLinks = [
  { name: "Core", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js" },
  { name: "ScrollTrigger", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js" },
  { name: "Draggable", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/Draggable.min.js" },
  { name: "MotionPath", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/MotionPathPlugin.min.js" },
  { name: "TextPlugin", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/TextPlugin.min.js" },
  { name: "Observer", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/Observer.min.js" },
  { name: "ScrollToPlugin", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollToPlugin.min.js" },
];

const clubPlugins = [
  { name: "Flip", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/Flip.min.js" },
  { name: "ScrollSmoother", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollSmoother.min.js" },
  { name: "SplitText", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js" },
  { name: "DrawSVGPlugin", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/DrawSVGPlugin.min.js" },
  { name: "MorphSVGPlugin", url: "https://cdn.jsdelivr.net/npm/gsap@3/dist/MorphSVGPlugin.min.js" },
];

const npmCommands = [
  "npm install gsap",
  "import gsap from 'gsap'",
  "import { ScrollTrigger } from 'gsap/ScrollTrigger'",
  "gsap.registerPlugin(ScrollTrigger)",
];

export default function InstallationSection() {
  return (
    <section id="installation" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Download className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Installation</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Get started with GSAP in minutes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* CDN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 bg-neon-cyan/10">
              <h3 className="font-bold text-neon-cyan">CDN (Quick Start)</h3>
            </div>
            <div className="p-4">
              <p className="text-white/60 mb-4">Add to your HTML:</p>
              <div className="bg-dark-950 rounded-lg p-4 overflow-x-auto mb-4">
                <pre className="text-sm font-mono text-neon-green">{`<!-- Core -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>

<!-- Free Plugins -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>`}</pre>
              </div>
              <p className="text-white/60 mb-2">Free Plugins:</p>
              <div className="space-y-1">
                {cdnLinks.map((link, i) => (
                  <code key={i} className="block text-xs text-white/50 truncate">{link.name}</code>
                ))}
              </div>
            </div>
          </motion.div>

          {/* NPM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 bg-neon-purple/10">
              <h3 className="font-bold text-neon-purple">NPM (Recommended)</h3>
            </div>
            <div className="p-4">
              <p className="text-white/60 mb-4">Install:</p>
              <div className="bg-dark-950 rounded-lg p-4 overflow-x-auto mb-4">
                <pre className="text-sm font-mono text-neon-green">npm install gsap</pre>
              </div>
              <p className="text-white/60 mb-2">Import & Register:</p>
              <div className="bg-dark-950 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm font-mono text-neon-green">{`import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);`}</pre>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Club Plugins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass rounded-2xl border border-white/10 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Package className="w-6 h-6 text-neon-pink" />
            <h3 className="text-xl font-bold">Club GSAP Plugins</h3>
            <span className="px-2 py-1 bg-neon-pink/20 text-neon-pink text-xs rounded">Requires License</span>
          </div>
          <p className="text-white/60 mb-4">Premium plugins for production use:</p>
          <div className="flex flex-wrap gap-2">
            {clubPlugins.map((plugin, i) => (
              <span key={i} className="px-3 py-1 bg-dark-950 rounded-full text-sm text-white/70">{plugin.name}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
