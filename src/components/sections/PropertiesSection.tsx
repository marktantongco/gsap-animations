"use client";

import { motion } from "framer-motion";
import { Move, RotateCcw, Maximize2, Palette } from "lucide-react";

const properties = [
  {
    category: "Transform Properties",
    icon: Move,
    items: [
      { name: "x", desc: "Horizontal position (px)" },
      { name: "y", desc: "Vertical position (px)" },
      { name: "rotation", desc: "Rotation (degrees)" },
      { name: "scale", desc: "Uniform scale" },
      { name: "scaleX", desc: "Horizontal scale" },
      { name: "scaleY", desc: "Vertical scale" },
      { name: "skewX", desc: "Horizontal skew" },
      { name: "skewY", desc: "Vertical skew" },
      { name: "transformOrigin", desc: "Transform pivot point" },
    ],
  },
  {
    category: "Appearance",
    icon: Palette,
    items: [
      { name: "opacity", desc: "Transparency (0-1)" },
      { name: "autoAlpha", desc: "Opacity + visibility" },
      { name: "backgroundColor", desc: "Background color" },
      { name: "color", desc: "Text color" },
      { name: "borderRadius", desc: "Corner radius" },
      { name: "boxShadow", desc: "Shadow" },
      { name: "filter", desc: "CSS filters" },
      { name: "clipPath", desc: "Clip path" },
    ],
  },
  {
    category: "Animation Control",
    icon: RotateCcw,
    items: [
      { name: "duration", desc: "Animation length (seconds)" },
      { name: "delay", desc: "Wait before starting" },
      { name: "ease", desc: "Easing function" },
      { name: "stagger", desc: "Offset for multiple targets" },
      { name: "repeat", desc: "Iterations (-1 = infinite)" },
      { name: "repeatDelay", desc: "Pause between repeats" },
      { name: "yoyo", desc: "Reverse on repeat" },
    ],
  },
  {
    category: "Size & Position",
    icon: Maximize2,
    items: [
      { name: "width", desc: "Element width" },
      { name: "height", desc: "Element height" },
      { name: "top", desc: "Top position" },
      { name: "left", desc: "Left position" },
      { name: "right", desc: "Right position" },
      { name: "bottom", desc: "Bottom position" },
      { name: "padding", desc: "Padding" },
      { name: "margin", desc: "Margin" },
    ],
  },
];

export default function PropertiesSection() {
  return (
    <section id="properties" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Animatable Properties</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            All properties you can animate with GSAP
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {properties.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <cat.icon className="w-5 h-5 text-neon-cyan" />
                <h3 className="text-lg font-bold">{cat.category}</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {cat.items.map((item, j) => (
                  <div key={j} className="bg-dark-950 rounded-lg p-3">
                    <code className="text-neon-purple text-sm">{item.name}</code>
                    <p className="text-white/50 text-xs mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
