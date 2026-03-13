"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Palette, Type, Grid, Zap, Crown } from "lucide-react";
import AnimationPreview, { FramerMotionPreview } from "@/components/ui/AnimationPreview";

const designVariants = [
  {
    id: "neon",
    name: "Neon Cyber",
    icon: Zap,
    description: "Dark background with glowing neon accents, perfect for tech startups",
    colors: {
      bg: "bg-dark-900",
      accent: "#00f5ff",
      text: "text-white",
    },
    sample: "rgba(0, 245, 255, 0.5)",
  },
  {
    id: "genz",
    name: "Gen Z",
    icon: Sparkles,
    description: "Bold, colorful, playful - vibrant gradients with expressive typography",
    colors: {
      bg: "bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400",
      accent: "#ffffff",
      text: "text-white",
    },
    sample: "linear-gradient(135deg, #ec4899, #8b5cf6, #06b6d4)",
  },
  {
    id: "minimal",
    name: "Minimal",
    icon: Palette,
    description: "Clean, lots of whitespace, sophisticated typography",
    colors: {
      bg: "bg-white",
      accent: "#000000",
      text: "text-gray-900",
    },
    sample: "#f3f4f6",
  },
  {
    id: "brutalist",
    name: "Brutalist",
    icon: Crown,
    description: "Bold, raw, high contrast - architectural and edgy",
    colors: {
      bg: "bg-yellow-400",
      accent: "#000000",
      text: "text-black",
    },
    sample: "#000000",
  },
  {
    id: "infographic",
    name: "Infographic",
    icon: Grid,
    description: "Data-driven, structured, informative with charts and stats",
    colors: {
      bg: "bg-slate-900",
      accent: "#3b82f6",
      text: "text-white",
    },
    sample: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  },
  {
    id: "glass",
    name: "Glassmorphism",
    icon: Sparkles,
    description: "Translucent blur effects, modern and ethereal",
    colors: {
      bg: "bg-gradient-to-br from-purple-900 to-blue-900",
      accent: "#ffffff",
      text: "text-white",
    },
    sample: "rgba(255, 255, 255, 0.1)",
  },
  {
    id: "swiss",
    name: "Swiss Style",
    icon: Type,
    description: "Grid-based, typography-focused, International Typographic Style",
    colors: {
      bg: "bg-red-600",
      accent: "#ff0000",
      text: "text-white",
    },
    sample: "#ffffff",
  },
];

const typographyCombos = [
  {
    name: "Inter + Playfair Display",
    use: "Elegant, editorial feel",
    headers: "font-serif",
    body: "font-sans",
  },
  {
    name: "Space Grotesk + JetBrains Mono",
    use: "Tech, developer-focused",
    headers: "font-display",
    body: "font-mono",
  },
  {
    name: "Outfit + Source Serif",
    use: "Modern yet classic",
    headers: "font-display",
    body: "font-serif",
  },
  {
    name: "Syne + DM Sans",
    use: "Creative, artistic",
    headers: "font-display",
    body: "font-sans",
  },
];

export default function DesignVariantsSection() {
  const [selectedVariant, setSelectedVariant] = useState("neon");

  return (
    <section id="design" className="py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Palette className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Design Variants</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Different visual styles with live animation previews - GSAP vs Framer Motion
          </p>
        </motion.div>

        {/* Design Variant Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {designVariants.map((variant) => (
            <button
              key={variant.id}
              onClick={() => setSelectedVariant(variant.id)}
              className={`px-4 py-2 rounded-full border transition-all ${
                selectedVariant === variant.id
                  ? "bg-neon-cyan text-dark-900 border-neon-cyan"
                  : "border-white/20 text-white/60 hover:border-neon-cyan"
              }`}
            >
              <span className="flex items-center gap-2">
                <variant.icon className="w-4 h-4" />
                {variant.name}
              </span>
            </button>
          ))}
        </div>

        {/* Animation Preview Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            key={`gsap-${selectedVariant}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 bg-neon-cyan/10">
              <h3 className="font-bold text-neon-cyan">GSAP</h3>
            </div>
            <div className="p-4">
              <AnimationPreview 
                type="scale" 
                variant={selectedVariant as any} 
              />
            </div>
          </motion.div>

          <motion.div
            key={`fm-${selectedVariant}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 bg-neon-purple/10">
              <h3 className="font-bold text-neon-purple">Framer Motion</h3>
            </div>
            <div className="p-4">
              <FramerMotionPreview 
                type="scale" 
                variant={selectedVariant as any} 
              />
            </div>
          </motion.div>
        </div>

        {/* Typography Combos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl border border-white/10 p-6"
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Type className="w-5 h-5 text-neon-cyan" />
            Typography Combinations
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {typographyCombos.map((combo, i) => (
              <div
                key={i}
                className="bg-dark-950 rounded-xl p-4 border border-white/10"
              >
                <h4 className="font-bold text-lg mb-1">{combo.name}</h4>
                <p className="text-white/50 text-sm mb-2">{combo.use}</p>
                <div className="flex gap-4 text-xs">
                  <span className="text-neon-cyan">Header: {combo.headers}</span>
                  <span className="text-neon-purple">Body: {combo.body}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Color Samples */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {designVariants.map((variant) => (
            <motion.div
              key={variant.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-xl border border-white/10 overflow-hidden"
            >
              <div
                className="h-20"
                style={{ background: variant.sample }}
              />
              <div className="p-3">
                <h4 className="font-bold text-sm">{variant.name}</h4>
                <p className="text-white/50 text-xs">{variant.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
